# RHTCC Page Link Diagrams

Visual companion to [PAGE_LINK_FLOWS.md](PAGE_LINK_FLOWS.md).

## Legend

- 📄 Site page
- 📝 Form or request
- 📍 In-page section or map
- ✉️ Email
- ☎️ Phone
- 🌐 External website
- ⛔ Disabled control
- Solid arrow: current destination
- Dashed arrow: planned consolidated destination

## Shared Navigation

Every page has these header controls. The logo returns Home and the menu button opens or closes the same navigation on mobile.

```mermaid
flowchart LR
    page["📄 Any page"] -->|"RHTCC logo"| home["🏠 Home"]
    page -->|"Temple"| temple["📄 Temple"]
    page -->|"Programs & Events"| programs["📄 Programs & Events"]
    page -->|"Puja Services"| puja["📄 Puja Services"]
    page -->|"Visit"| visit["📄 Visit"]
    page -->|"Support Us"| support["📄 Support Us"]
    page -->|"Toggle menu"| menu["☰ Mobile navigation"]
```

## Home

```mermaid
flowchart LR
    home["🏠 Home"]
    home -->|"Explore the Mela"| mela["📄 Sravan Mela"]
    home -->|"Sravan Mela card"| mela
    home -->|"HPCC"| hpcc["🌐 HPCC website"]
    home -->|"Discover mission"| temple["📄 Temple"]
    home -->|"Read about Acharyas"| priests["📍 Temple: Priests"]
    home -->|"View all programs"| programs["📄 Programs & Events"]
    home -->|"Explore Puja Services"| puja["📄 Puja Services"]
    home -->|"Request a Puja ×2"| pujaRequest["📝 Temporary Puja Request"]
    pujaRequest -.->|"planned"| contactPuja["📝 Contact: Puja"]
    home -->|"Get directions"| maps["📍 Google Maps"]
    home -->|"Phone"| phone["☎️ Temple phone"]
    home -->|"Email"| email["✉️ Temple email"]
    home -->|"Plan Your Visit"| visit["📄 Visit"]
    home -->|"Contact Form"| contactRequest["📝 Temporary General Contact"]
    contactRequest -.->|"planned"| contact["📝 Contact: General"]
    home -->|"Ways to Support"| support["📄 Support Us"]
    home -->|"Volunteer"| volunteer["📝 Temporary Volunteer Interest"]
    volunteer -.->|"planned"| contactVolunteer["📝 Contact: Volunteer"]
```

Footer: Temple, Programs & Events, Puja Services, and Visit.

## Temple

```mermaid
flowchart LR
    temple["📄 Temple"]
    temple -->|"Meet Our Acharyas"| priests["📍 Priests section"]
    temple -->|"Plan Your Visit"| visitSection["📍 Visit: Visit section"]
    temple -->|"HPCC"| hpcc["🌐 HPCC website"]
    temple -->|"Explore Programs"| programs["📄 Programs & Events"]
    temple -->|"View Puja Services"| puja["📄 Puja Services"]
    temple -->|"Explore Services"| puja
    temple -->|"Request a Puja"| pujaRequest["📝 Temporary Puja Request"]
    pujaRequest -.->|"planned"| contactPuja["📝 Contact: Puja"]
    temple -->|"Volunteer with RHTCC"| volunteer["📝 Temporary Volunteer Interest"]
    volunteer -.->|"planned"| contactVolunteer["📝 Contact: Volunteer"]
```

Footer: Temple, Programs & Events, Visit, Puja Services, and temporary General Contact.

## Programs & Events

```mermaid
flowchart LR
    programs["📄 Programs & Events"]
    programs -->|"View the Schedule"| schedule["📍 Schedule section"]
    programs -->|"Upcoming Events"| events["📍 Events section"]
    programs -->|"Explore Sravan Mela"| mela["📄 Sravan Mela"]
    programs -->|"Register: Janmashtami"| tempReg1["📝 Temporary Event Registration"]
    programs -->|"Register: Ganesha Chaturthi"| tempReg1
    programs -->|"Event Registration"| tempReg1
    tempReg1 -.->|"planned + event context"| registration["📝 Registration"]
```

Footer: Temple, Programs & Events, Visit, Puja Services, and temporary General Contact.

## Puja Services

```mermaid
flowchart LR
    puja["📄 Puja Services"]
    puja -->|"Explore Services"| services["📍 Services section"]
    puja -->|"Choose a Priest"| priests["📍 Priests section"]
    puja -->|"Query: Santosh Tripathy"| emailSantosh["✉️ Priest email"]
    puja -->|"Query: Manojdutt Tripathy"| emailManoj["✉️ Priest email"]
    puja -->|"Email Your Query"| emailPuja["✉️ Puja email"]
    emailSantosh -.->|"planned"| contact["📝 Contact: Puja + priest"]
    emailManoj -.->|"planned"| contact
    emailPuja -.->|"planned"| contact
    puja -->|"Phone"| phone["☎️ Temple phone"]
```

Footer: Temple, Programs & Events, Visit, Puja Services, and temporary General Contact.

## Visit

```mermaid
flowchart LR
    visit["📄 Visit"]
    visit -->|"Plan Your Visit"| visitSection["📍 Visit section"]
    visit -->|"Support RHTCC"| support["📄 Support Us"]
    visit -->|"Get directions"| maps["📍 Google Maps"]
    visit -->|"Phone"| phone["☎️ Temple phone"]
    visit -->|"Email"| email["✉️ Temple email"]
    visit -->|"Full Weekly Schedule"| schedule["📍 Programs: Schedule"]
    visit -->|"Contact Form / General Contact"| general["📝 Temporary General Contact"]
    general -.->|"planned"| contact["📝 Contact: General"]
    visit -->|"Puja Request"| pujaRequest["📝 Temporary Puja Request"]
    pujaRequest -.->|"planned"| contactPuja["📝 Contact: Puja"]
    visit -->|"Event Registration"| eventRequest["📝 Temporary Event Registration"]
    eventRequest -.->|"planned"| registration["📝 Registration"]
```

Footer: Temple, Programs & Events, Visit section, Puja Services, and temporary General Contact.

## Support Us

```mermaid
flowchart LR
    support["📄 Support Us"]
    support -->|"Choose a Way to Give"| giving["📍 Giving section"]
    support -->|"Multiply Your Gift"| matching["📍 Matching section"]
    support -->|"Donate with PayPal"| paypal["🌐 PayPal"]
    support -->|"Open Microsoft Benevity"| benevity["🌐 Benevity"]
    support -->|"Call / assistance phone"| phone["☎️ Temple phone"]
    support -->|"Ask About Sponsorship"| sponsorEmail["✉️ Sponsorship email"]
    sponsorEmail -.->|"planned"| sponsorForm["📝 Contact: Sponsorship"]
    support -->|"Matching Help / donation email"| donationEmail["✉️ Donation email"]
    donationEmail -.->|"planned"| donationForm["📝 Contact: Donation Help"]
```

Footer: Temple, Programs & Events, Visit, Puja Services, and temporary General Contact.

## Requests & Registration

```mermaid
flowchart LR
    request["📄 Temporary Requests & Registration"]
    request -->|"Puja Request"| pujaSection["📍 Puja section"]
    request -->|"Event Registration"| eventSection["📍 Event section"]
    request -->|"General Contact"| contactSection["📍 Contact section"]
    pujaSection --> phone1["☎️ Temple phone"]
    pujaSection --> email1["✉️ Puja email"]
    pujaSection --> disabled1["⛔ Submission Coming Soon"]
    eventSection --> programs["📍 Programs: Events"]
    eventSection --> disabled2["⛔ Registration Coming Soon"]
    contactSection --> phone2["☎️ Temple phone"]
    contactSection --> email2["✉️ Temple email"]
    contactSection --> disabled3["⛔ Contact Form Coming Soon"]
    request -->|"View Ways to Give"| support["📄 Support Us"]
    request -->|"Donation phone"| phone3["☎️ Temple phone"]
    request -->|"Donation email"| email3["✉️ Donation email"]
    pujaSection -.->|"planned"| contactPuja["📝 Contact: Puja"]
    contactSection -.->|"planned"| contact["📝 Contact: General"]
    eventSection -.->|"planned"| registration["📝 Registration"]
```

Footer: Temple, Programs & Events, Visit, Puja Services, and General Contact section.

## Sravan Mela

```mermaid
flowchart LR
    mela["📄 Sravan Mela"]
    mela -->|"Previous / Next slide"| carousel["🖼️ Banner carousel"]
    mela -->|"Slide 1–8"| carousel
    mela -->|"Preview registration / Event Registration"| tempReg["📝 Temporary Event Registration"]
    tempReg -.->|"planned + Sravan Mela"| registration["📝 Registration"]
    mela -->|"Become a Sponsor"| sponsorEmail["✉️ Sponsorship email"]
    mela -->|"Request Sponsorship Kit"| sponsorEmail
    sponsorEmail -.->|"planned + Sravan Mela"| sponsorForm["📝 Contact: Sponsorship"]
    mela -->|"Volunteer Interest"| volunteer["📝 Temporary Volunteer Interest"]
    volunteer -.->|"planned + Sravan Mela"| volunteerForm["📝 Contact: Volunteer"]
    mela -->|"All Programs & Events"| programs["📄 Programs & Events"]
```

This event page has no linked footer controls.

## Contact

```mermaid
flowchart LR
    source["📄 Source page"] -->|"topic / subject / priest / event"| contact["📝 Contact"]
    contact --> category["📋 Preselected category"]
    contact --> phone["☎️ Temple phone"]
    contact --> email["✉️ Temple email"]
    contact --> disabled["⛔ Submission Coming Soon"]
```

## Final Form Routing

```mermaid
flowchart LR
    events["🎟️ Events / festivals / programs / classes"] --> registration["📝 registration.html"]
    general["💬 Questions / feedback"] --> contact["📝 pages/contact.html"]
    puja["🪔 Puja / priest requests"] --> contact
    volunteer["🙋 Volunteer interest"] --> contact
    sponsor["🤝 Sponsorship"] --> contact
    donation["💳 Donation help"] --> contact
```