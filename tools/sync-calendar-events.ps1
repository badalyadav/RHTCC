$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$sourceDirectory = Join-Path $projectRoot 'content'
$targetPath = Join-Path $projectRoot 'content/calendar-events.generated.js'
$expectedHeaders = @(
  'date', 'id', 'title', 'category', 'type_label', 'tithi', 'source', 'source_url',
  'icon', 'featured', 'published', 'description', 'venue', 'image', 'image_alt',
  'detail_url', 'flyer_url', 'news_url', 'registration_url', 'website_url',
  'affected_program_id', 'schedule_status', 'schedule_message', 'end_date',
  'start_time', 'end_time', 'time_label', 'contact_url'
)

$sourcePaths = @(
  Get-ChildItem -LiteralPath $sourceDirectory -Filter 'calendar-events-*.csv' -File |
    Sort-Object Name
)
if ($sourcePaths.Count -eq 0) {
  throw 'content must contain at least one calendar-events-YYYY.csv file.'
}

$rows = @()
foreach ($sourcePath in $sourcePaths) {
  if ($sourcePath.BaseName -notmatch '^calendar-events-(\d{4})$') {
    throw "Calendar CSV '$($sourcePath.Name)' must use the name calendar-events-YYYY.csv."
  }
  $sourceYear = $Matches[1]
  $fileRows = @(Import-Csv -LiteralPath $sourcePath.FullName)
  if ($fileRows.Count -eq 0) {
    throw "content/$($sourcePath.Name) must contain at least one event row."
  }

  $actualHeaders = @($fileRows[0].PSObject.Properties.Name)
  if (($actualHeaders -join ',') -ne ($expectedHeaders -join ',')) {
    throw "Unexpected CSV columns in '$($sourcePath.Name)'. Expected: $($expectedHeaders -join ', ')"
  }

  foreach ($row in $fileRows) {
    if (([string]$row.date).Trim() -notmatch "^$sourceYear-\d{2}-\d{2}$") {
      throw "Row '$($row.id)' in '$($sourcePath.Name)' must have a date in $sourceYear."
    }
  }
  $rows += $fileRows
}

function Get-RequiredValue {
  param([pscustomobject]$Row, [string]$Field)

  $value = ([string]$Row.$Field).Trim()
  if (-not $value) {
    throw "Row '$($Row.id)' requires a value for '$Field'."
  }
  return $value
}

function Get-BooleanValue {
  param([pscustomobject]$Row, [string]$Field, [bool]$Default)

  $value = ([string]$Row.$Field).Trim().ToLowerInvariant()
  if (-not $value) {
    return $Default
  }
  if ($value -notin @('true', 'false')) {
    throw "Row '$($Row.id)' has invalid '$Field' value '$value'. Use true or false."
  }
  return $value -eq 'true'
}

function Test-LocalReference {
  param([pscustomobject]$Row, [string]$Field)

  $value = ([string]$Row.$Field).Trim()
  if (-not $value -or $value -match '^(?:https?:|#)') {
    return
  }

  $relativePath = ($value -split '[?#]', 2)[0].Replace('/', '\')
  if (-not (Test-Path -LiteralPath (Join-Path $projectRoot $relativePath))) {
    throw "Row '$($Row.id)' references a missing file in '$Field': $value"
  }
}

function Get-OptionalDate {
  param(
    [pscustomobject]$Row,
    [string]$Field,
    [string]$SourceYear
  )

  $value = ([string]$Row.$Field).Trim()
  if (-not $value) {
    return $null
  }

  $parsedDate = [datetime]::MinValue
  if (
    $value -notmatch "^$SourceYear-\d{2}-\d{2}$" -or
    -not [datetime]::TryParseExact(
      $value,
      'yyyy-MM-dd',
      [Globalization.CultureInfo]::InvariantCulture,
      [Globalization.DateTimeStyles]::None,
      [ref]$parsedDate
    )
  ) {
    throw "Row '$($Row.id)' has invalid '$Field' value '$value'. Use a date in $SourceYear."
  }

  return $parsedDate
}

function Get-OptionalTime {
  param([pscustomobject]$Row, [string]$Field)

  $value = ([string]$Row.$Field).Trim()
  if (-not $value) {
    return ''
  }

  $parsedTime = [datetime]::MinValue
  if (-not [datetime]::TryParseExact(
    $value,
    'HH:mm',
    [Globalization.CultureInfo]::InvariantCulture,
    [Globalization.DateTimeStyles]::None,
    [ref]$parsedTime
  )) {
    throw "Row '$($Row.id)' has invalid '$Field' value '$value'. Use 24-hour HH:mm format."
  }

  return $value
}

$seenIds = @{}
$events = @()

foreach ($row in $rows) {
  $id = Get-RequiredValue -Row $row -Field 'id'
  if ($seenIds.ContainsKey($id)) {
    throw "Calendar event id '$id' is duplicated."
  }
  $seenIds[$id] = $true

  if (-not (Get-BooleanValue -Row $row -Field 'published' -Default $true)) {
    continue
  }

  $date = Get-RequiredValue -Row $row -Field 'date'
  $parsedDate = [datetime]::MinValue
  if (-not [datetime]::TryParseExact(
    $date,
    'yyyy-MM-dd',
    [Globalization.CultureInfo]::InvariantCulture,
    [Globalization.DateTimeStyles]::None,
    [ref]$parsedDate
  )) {
    throw "Row '$id' has invalid date '$date'. Use YYYY-MM-DD format."
  }

  foreach ($field in @('image', 'detail_url', 'flyer_url', 'registration_url', 'contact_url')) {
    Test-LocalReference -Row $row -Field $field
  }

  $endDate = Get-OptionalDate -Row $row -Field 'end_date' -SourceYear $date.Substring(0, 4)
  if ($endDate -and $endDate -lt $parsedDate) {
    throw "Row '$id' has an end_date before its start date."
  }

  $startTime = Get-OptionalTime -Row $row -Field 'start_time'
  $endTime = Get-OptionalTime -Row $row -Field 'end_time'
  if ($endTime -and -not $startTime) {
    throw "Row '$id' cannot define end_time without start_time."
  }

  $tithi = ([string]$row.tithi).Trim()
  $description = ([string]$row.description).Trim()
  $event = [ordered]@{
    id = $id
    title = Get-RequiredValue -Row $row -Field 'title'
    date = $date
    category = Get-RequiredValue -Row $row -Field 'category'
    typeLabel = Get-RequiredValue -Row $row -Field 'type_label'
    source = Get-RequiredValue -Row $row -Field 'source'
    sourceUrl = ([string]$row.source_url).Trim()
    featured = Get-BooleanValue -Row $row -Field 'featured' -Default $false
    description = if ($description) { $description } else { $tithi }
    venue = ([string]$row.venue).Trim()
  }
  if ($tithi) {
    $event.tithi = $tithi
  }
  if ($endDate) {
    $event.endDate = $endDate.ToString('yyyy-MM-dd')
  }
  if ($startTime) {
    $event.startTime = $startTime
  }
  if ($endTime) {
    $event.endTime = $endTime
  }
  $timeLabel = ([string]$row.time_label).Trim()
  if ($timeLabel) {
    $event.timeLabel = $timeLabel
  }

  $optionalFields = [ordered]@{
    icon = 'icon'
    image = 'image'
    imageAlt = 'image_alt'
    detailUrl = 'detail_url'
    flyerUrl = 'flyer_url'
    newsUrl = 'news_url'
    registrationUrl = 'registration_url'
    websiteUrl = 'website_url'
    contactUrl = 'contact_url'
  }
  foreach ($property in $optionalFields.Keys) {
    $value = ([string]$row.($optionalFields[$property])).Trim()
    if ($value) {
      $event[$property] = $value
    }
  }

  $affectedProgramId = ([string]$row.affected_program_id).Trim()
  if ($affectedProgramId) {
    $event.scheduleChanges = @(
      [pscustomobject][ordered]@{
        programId = $affectedProgramId
        status = Get-RequiredValue -Row $row -Field 'schedule_status'
        message = Get-RequiredValue -Row $row -Field 'schedule_message'
      }
    )
  }

  $events += [pscustomobject]$event
}

$events = @($events | Sort-Object date, title)
$json = ConvertTo-Json $events -Depth 8
$flyerDirectory = Join-Path $projectRoot 'assets/flyers'
$flyerEvents = @(
  Get-ChildItem -LiteralPath $flyerDirectory -File |
    Where-Object { $_.BaseName -match '^(\d{4}-\d{2}-\d{2})-(.+)$' } |
    ForEach-Object {
      $date = $Matches[1]
      $eventSlug = $Matches[2] -replace '-(?:evening-aarti|kumkum-marigold|lotus-rose|maroon-gold|peacock-jewel|saffron-sunrise|sandalwood|temple-jade)-(?:balanced|centered|hero-left|hero-top|schedule-first)$', ''
      $title = (($eventSlug -split '-') | ForEach-Object {
        if ($_.Length -eq 0) { return }
        $_.Substring(0, 1).ToUpperInvariant() + $_.Substring(1)
      }) -join ' '
      $relativePath = "assets/flyers/$($_.Name)"

      [pscustomobject][ordered]@{
        id = "flyer-$($_.BaseName.ToLowerInvariant() -replace '[^a-z0-9]+', '-')"
        title = $title
        date = $date
        category = 'temple'
        typeLabel = 'Event Flyer'
        source = 'flyer'
        featured = $false
        description = 'Event details are available on the flyer.'
        venue = ''
        image = $relativePath
        imageAlt = "$title event flyer"
        flyerUrl = $relativePath
      }
    } |
    Sort-Object date, title
)
$flyerJson = ConvertTo-Json $flyerEvents -Depth 5
$generatedContent = @"
// Generated from content/calendar-events-YYYY.csv by tools/sync-calendar-events.ps1.
// Dated files in assets/flyers are included as a second event source.
// Edit the yearly CSV sources or selected flyers, then run the sync script. Do not edit this file directly.
window.templeCalendarEvents = $json;
window.templeFlyerEvents = $flyerJson;
"@

[System.IO.File]::WriteAllText(
  $targetPath,
  $generatedContent,
  [System.Text.UTF8Encoding]::new($false)
)

Write-Host "Updated content/calendar-events.generated.js from $($rows.Count) calendar rows and $($flyerEvents.Count) dated flyers."
