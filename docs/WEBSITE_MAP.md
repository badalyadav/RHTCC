# RHTCC Website Map

See [PAGE_LINK_FLOWS.md](PAGE_LINK_FLOWS.md) for every current page link and button, listed in page order with its destination.

## Site Flow

```mermaid
flowchart TD
    home["Home"]
    home --> temple["Temple"]
    home --> programs["Events"]
    home --> puja["Puja Services"]
    home --> visit["Visit"]
    home --> support["Support Us"]

    programs --> calendar["Temple Calendar"]
    programs -. optional .-> panchang["Panchang Observances"]
    programs --> event["Complex Event Detail"]
    programs --> registration["Registration"]
    event --> registration

    temple --> contact["Contact / Query"]
    puja --> contact
    visit --> contact
    support --> contact
    event --> contact

    visit --> maps["Google Maps"]
    support --> payment["Donation Providers"]
```

The logo returns to Home. Every page uses the same primary navigation: Temple, Events, Puja Services, Visit, and Support Us.

## Events Discovery Flow

1. The home hero flows directly into a simple upcoming-event flyer carousel.
2. On mobile, one flyer is the focus. A short date timeline beneath the flyers
   follows the active item and can also select an event.
3. The Events page starts with confirmed RHTCC activities, then shows daily and
   weekly programs, followed by the monthly calendar.
4. Panchang observances are hidden by default and can be enabled as calendar
   context. They do not imply that RHTCC is hosting a program.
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

Pass context when possible, for example: `registration.html?event=sravan-mela`.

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
| `pages/programs-events.html` | Updated | Upcoming RHTCC events, regular rhythm, and optional Panchang calendar |
| `pages/puja-services.html` | Updated | Puja and priest queries now route to Contact |
| `pages/visit-support.html` | Updated | General and puja requests now route to Contact |
| `pages/donate.html` | Updated | Donation, matching, and sponsorship queries now route to Contact |
| `events/sravan-mela/index.html` | Partially updated | Sponsorship and volunteer links use Contact; registration remains temporary |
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