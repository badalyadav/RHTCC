# RHTCC Website Map

See [PAGE_LINK_FLOWS.md](PAGE_LINK_FLOWS.md) for every current page link and button, listed in page order with its destination.

## Site Flow

```mermaid
flowchart TD
    home["Home"]
    home --> temple["Temple"]
    home --> events["Events section"]
    home --> puja["Puja Services"]
    home --> visit["Visit"]
    home --> support["Support Us"]

    events --> event["Complex Event Detail"]
    events --> registration["Registration"]
    event --> registration

    temple --> contact["Contact / Query"]
    puja --> contact
    visit --> contact
    support --> contact
    event --> contact

    visit --> maps["Google Maps"]
    support --> payment["Donation Providers"]
```

The logo returns to Home. Every page uses the same primary navigation: Temple, Puja Services, Visit, and Support Us.

## Events Discovery Flow

1. The home hero flows directly into a simple upcoming-event flyer carousel.
2. On mobile, one flyer is the focus. A short date timeline beneath the flyers
   follows the active item and can also select an event.
3. The homepage continues with daily and weekly programs and recurring programs.
4. Event listings combine published event records with dated files from the
   selected flyer directory. Matching records are merged rather than duplicated.
5. Simple events keep their essential facts and attendance action in the card.
   Only complex or multi-day events that need substantial extra content receive
   a separate detail page.

## Form Categories

### Registration Page

Planned destination: `registration.html`

Use only for:

- Event registration
- Festival registration
- Program or class registration

Pass event context when possible, for example: `registration.html?event=<event-id>`.

### Contact / Query Page

Implemented destination: `pages/contact.html`

Use for:

- General questions, feedback, and suggestions
- Puja and priest-service requests
- Priest preference or query
- Volunteer interest
- Sponsorship inquiry
- Donation assistance

Supported URL context:

- `topic`: `general`, `feedback`, `puja`, `volunteer`, `sponsorship`, `donation-help`, or `matching`
- `subject`: an exact dropdown value, such as `Griha Pravesham`
- `priest`: `santosh-tripathy` or `manojdutt-tripathy`
- `event`: event context added to the message

Examples: `pages/contact.html?topic=volunteer` and `pages/contact.html?topic=puja&subject=Griha%20Pravesham`.

Phone and email remain fallback options. They should not replace the main form link.

## Pages to Address

| Page | Status | Required action |
| --- | --- | --- |
| `index.html` | Updated | Hero followed by a simple flyer carousel and local timeline |
| `pages/temple.html` | Updated | Puja and volunteer requests now route to Contact |
| `pages/puja-services.html` | Updated | Puja and priest queries now route to Contact |
| `pages/donate.html` | Updated | Donation, matching, and sponsorship queries now route to Contact |
| `pages/request.html` | Temporary | Retain for event registration until Registration is built |
| `registration.html` | Planned | Create one shared registration page |
| `pages/contact.html` | Implemented | Shared categorized contact/query form |

## Rules

1. All registrations go to `registration.html`.
2. All questions, requests, volunteer interest, and support inquiries go to `pages/contact.html`.
3. Event detail pages are conditional and pass the event name to Registration.
4. Content pages explain; the two form pages collect information.
5. Standardize the header and footer links across every page.
6. Temple event facts come from the yearly CSV; flyer artwork is supporting media, not the only source of information.