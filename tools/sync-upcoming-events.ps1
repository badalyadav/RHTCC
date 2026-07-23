$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $projectRoot 'content/upcoming-events.md'
$targetPath = Join-Path $projectRoot 'content/upcoming-events.generated.js'

$markdown = [System.IO.File]::ReadAllText($sourcePath)
$serializedMarkdown = ConvertTo-Json $markdown -Compress
$generatedContent = "window.upcomingEventsMarkdown = $serializedMarkdown;`n"

[System.IO.File]::WriteAllText(
  $targetPath,
  $generatedContent,
  [System.Text.UTF8Encoding]::new($false)
)

Write-Host "Updated content/upcoming-events.generated.js"