# RHTCC Page Link Flows

Current-state audit: July 23, 2026. Contact/query routes were consolidated into `pages/contact.html` after the original control inventory below was recorded.

See [PAGE_LINK_DIAGRAMS.md](PAGE_LINK_DIAGRAMS.md) for the icon-based visual version.

## Contact Form Routing Update

All general, puja, priest, volunteer, sponsorship, donation-help, and matching-gift links now open `pages/contact.html` with URL context. Event registration remains on `pages/request.html#event-registration` until `registration.html` is built.

| Source intent | Current destination |
| --- | --- |
| General inquiry | `pages/contact.html?topic=general` |
| Puja request | `pages/contact.html?topic=puja` |
| Specific puja | `pages/contact.html?topic=puja&subject=<puja>` |
| Priest query | `pages/contact.html?topic=puja&priest=<priest>` |
| Volunteer interest | `pages/contact.html?topic=volunteer` |
| Sponsorship | `pages/contact.html?topic=sponsorship&event=<event>` |
| Donation assistance | `pages/contact.html?topic=donation-help` |
| Employer matching | `pages/contact.html?topic=matching` |

Each row represents one visible link or button in page order. Form links also show the planned consolidated destination from `WEBSITE_MAP.md`.

## Home (`index.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle menu -> opens/closes mobile navigation |
| Event | Explore the Mela -> Sravan Mela (`events/sravan-mela/index.html`) |
| Welcome | Hindu Prayer & Culture Center -> external organization website |
| Welcome | Discover our mission, deities and community -> Temple (`pages/temple.html`) |
| Events | Sravan Mela event card -> Sravan Mela (`events/sravan-mela/index.html`) |
| Events | View All Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Puja | Explore Puja Services -> Puja Services (`pages/puja-services.html`) |
| Puja | Request a Puja -> temporary Puja Request (`pages/request.html#puja-request`) -> planned Contact (`pages/contact.html?topic=puja`) |
| Priests | Read about our Acharyas -> Priests (`pages/temple.html#priests`) |
| Priests | Request a puja -> temporary Puja Request (`pages/request.html#puja-request`) -> planned Contact (`pages/contact.html?topic=puja`) |
| Visit | Get directions -> external Google Maps directions |
| Visit | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Visit | rhtccinfo@gmail.com -> opens email |
| Visit | Plan Your Visit -> Visit (`pages/visit-support.html`) |
| Visit | Contact Form -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |
| Support | Ways to Support -> Support Us (`pages/donate.html`) |
| Support | Volunteer -> temporary Volunteer Interest (`pages/request.html#volunteer-interest`) -> planned Contact (`pages/contact.html?topic=volunteer`) |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Visit & Support -> Visit (`pages/visit-support.html`) |

## Temple (`pages/temple.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> current page (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Hero | Meet Our Acharyas -> Priests section (`#priests`) |
| Hero | Plan Your Visit -> Visit section (`pages/visit-support.html#visit`) |
| About | Hindu Prayer & Culture Center -> external organization website |
| Content | Explore Programs -> Programs & Events (`pages/programs-events.html`) |
| Content | View Puja Services -> Puja Services (`pages/puja-services.html`) |
| Priests | Request a Puja -> temporary Puja Request (`pages/request.html#puja-request`) -> planned Contact (`pages/contact.html?topic=puja`) |
| Priests | Explore Services -> Puja Services (`pages/puja-services.html`) |
| Volunteers | Volunteer with RHTCC -> temporary Volunteer Interest (`pages/request.html#volunteer-interest`) -> planned Contact (`pages/contact.html?topic=volunteer`) |
| Footer | Temple -> current page (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit (`pages/visit-support.html`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |

## Programs & Events (`pages/programs-events.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> current page (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Hero | View the Schedule -> Schedule section (`#schedule`) |
| Hero | Upcoming Events -> Events section (`#events`) |
| Events | Explore event details: Sravan Mela -> Sravan Mela (`events/sravan-mela/index.html`) |
| Events | Registration information: Krishna Janmashtami -> temporary Event Registration (`pages/request.html#event-registration`) -> planned Registration (`registration.html?event=krishna-janmashtami`) |
| Events | Registration information: Ganesha Chaturthi -> temporary Event Registration (`pages/request.html#event-registration`) -> planned Registration (`registration.html?event=ganesha-chaturthi`) |
| CTA | Event Registration -> temporary Event Registration (`pages/request.html#event-registration`) -> planned Registration (`registration.html`) |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> current page (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit (`pages/visit-support.html`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |

## Puja Services (`pages/puja-services.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> current page (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Hero | Explore Services -> Services section (`#services`) |
| Hero | Choose a Priest -> Priests section (`#priests`) |
| Priests | Leave a Query: Acharya Santosh Tripathy -> email with priest subject -> planned Contact (`pages/contact.html?topic=puja&priest=santosh-tripathy`) |
| Priests | Leave a Query: Acharya Manojdutt Tripathy -> email with priest subject -> planned Contact (`pages/contact.html?topic=puja&priest=manojdutt-tripathy`) |
| CTA | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| CTA | Email Your Query -> email with Puja Service Query subject -> planned Contact (`pages/contact.html?topic=puja`) |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit (`pages/visit-support.html`) |
| Footer | Puja Services -> current page (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |

## Visit (`pages/visit-support.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> current page (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Hero | Plan Your Visit -> Visit section (`#visit`) |
| Hero | Support RHTCC -> Support Us (`pages/donate.html`) |
| Visit | Get directions -> external Google Maps directions |
| Visit | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Visit | rhtccinfo@gmail.com -> opens email |
| Visit | Full Weekly Schedule -> Schedule (`pages/programs-events.html#schedule`) |
| Visit | Contact Form -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |
| Contact | General Contact -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |
| Contact | Puja Request -> temporary Puja Request (`pages/request.html#puja-request`) -> planned Contact (`pages/contact.html?topic=puja`) |
| Contact | Event Registration -> temporary Event Registration (`pages/request.html#event-registration`) -> planned Registration (`registration.html`) |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit section (`#visit`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |

## Support Us (`pages/donate.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> current page (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Hero | Choose a Way to Give -> Giving section (`#giving`) |
| Hero | Multiply Your Gift -> Matching section (`#matching`) |
| Giving | Donate with PayPal -> external PayPal donation page |
| Giving | Call (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Giving | Ask About Sponsorship -> email with Program Sponsorship subject -> planned Contact (`pages/contact.html?topic=sponsorship`) |
| Matching | Open Microsoft Benevity -> external employer-giving page |
| Matching | Request Matching Help -> email with Employer Matching Gift subject -> planned Contact (`pages/contact.html?topic=donation-help`) |
| Assistance | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Assistance | rhtccinfo@gmail.com -> email with Donation Information subject -> planned Contact (`pages/contact.html?topic=donation-help`) |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit (`pages/visit-support.html`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> temporary General Contact (`pages/request.html#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |

## Requests & Registration (`pages/request.html`)

This is a temporary combined page. Its sections will move to Registration or Contact.

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Hero | Puja Request -> Puja Request section (`#puja-request`) -> planned Contact (`pages/contact.html?topic=puja`) |
| Hero | Event Registration -> Event Registration section (`#event-registration`) -> planned Registration (`registration.html`) |
| Hero | General Contact -> General Contact section (`#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |
| Puja form | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Puja form | rhtccinfo@gmail.com -> email with Puja Service Request subject |
| Puja form | Submission Coming Soon -> disabled; no action |
| Event form | Programs & Events page -> Events section (`pages/programs-events.html#events`) |
| Event form | Registration Coming Soon -> disabled; no action |
| Contact form | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Contact form | rhtccinfo@gmail.com -> opens email |
| Contact form | Contact Form Coming Soon -> disabled; no action |
| Donation | View Ways to Give -> Support Us (`pages/donate.html`) |
| Donation | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Donation | rhtccinfo@gmail.com -> email with Donation Information subject |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit (`pages/visit-support.html`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> General Contact section (`#contact-request`) -> planned Contact (`pages/contact.html?topic=general`) |

The Volunteer Interest section has no active link or button on this page; it only instructs visitors to use email.

## Sravan Mela (`events/sravan-mela/index.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`../../index.html`) |
| Header | Temple -> Temple (`../../pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`../../pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`../../pages/puja-services.html`) |
| Header | Visit -> Visit (`../../pages/visit-support.html`) |
| Header | Support Us -> Support Us (`../../pages/donate.html`) |
| Header | Toggle menu -> opens/closes mobile navigation |
| Carousel | Previous slide -> displays previous banner |
| Carousel | Next slide -> displays next banner |
| Carousel | Go to slide 1 through 8 -> eight script-generated buttons display the selected banner |
| Notice | Preview the event registration form -> temporary Event Registration (`../../pages/request.html#event-registration`) -> planned Registration (`../../registration.html?event=sravan-mela`) |
| Sponsorship | Become a Sponsor -> email to `info@rhtcc.org` with sponsorship subject -> planned Contact (`../../pages/contact.html?topic=sponsorship&event=sravan-mela`) |
| Sponsorship | Request Sponsorship Kit -> email to `info@rhtcc.org` with sponsorship enquiry subject -> planned Contact (`../../pages/contact.html?topic=sponsorship&event=sravan-mela`) |
| Contact | Event Registration -> temporary Event Registration (`../../pages/request.html#event-registration`) -> planned Registration (`../../registration.html?event=sravan-mela`) |
| Contact | Volunteer Interest -> temporary Volunteer Interest (`../../pages/request.html#volunteer-interest`) -> planned Contact (`../../pages/contact.html?topic=volunteer&event=sravan-mela`) |
| Contact | All RHTCC Programs & Events -> Programs & Events (`../../pages/programs-events.html`) |

This event page has no linked footer controls.

## Contact (`pages/contact.html`)

| Area | Control -> destination |
| --- | --- |
| Header | RHTCC logo -> Home (`index.html`) |
| Header | Temple -> Temple (`pages/temple.html`) |
| Header | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Header | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Header | Visit -> Visit (`pages/visit-support.html`) |
| Header | Support Us -> Support Us (`pages/donate.html`) |
| Header | Toggle navigation -> opens/closes mobile navigation |
| Contact | (425) 766-3352 -> starts a phone call (`tel:+14257663352`) |
| Contact | rhtccinfo@gmail.com -> opens email |
| Form | Subject / Category -> preselected by `topic`, `subject`, or `priest` URL context |
| Form | Submission Coming Soon -> disabled placeholder; no action |
| Footer | Temple -> Temple (`pages/temple.html`) |
| Footer | Programs & Events -> Programs & Events (`pages/programs-events.html`) |
| Footer | Directions & Contact -> Visit (`pages/visit-support.html`) |
| Footer | Puja Services -> Puja Services (`pages/puja-services.html`) |
| Footer | Send an Inquiry -> current page (`pages/contact.html`) |

## Consolidation Summary

| Current link type | Final destination |
| --- | --- |
| Event, festival, program, or class registration | `registration.html` |
| General contact, feedback, or suggestions | `pages/contact.html?topic=general` |
| Puja or priest request | `pages/contact.html?topic=puja` |
| Volunteer interest | `pages/contact.html?topic=volunteer` |
| Sponsorship inquiry | `pages/contact.html?topic=sponsorship` |
| Donation or matching assistance | `pages/contact.html?topic=donation-help` |

Direct payment providers, maps, phone calls, and email remain external or fallback actions.