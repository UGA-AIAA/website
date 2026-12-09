# UGA Aerospace information architecture audit

Audited October 9, 2026. Scope: publicly available content at https://aerospace.uga.edu. Current navigation was read directly from the live browser DOM because search-engine extracts contained an older site hierarchy. Content facts below are the website's published claims, not independently verified engineering or competition results. No production pages were edited.

## Decision

Consolidate **Teams** and **Projects** into one **Teams & Projects** destination. Give visitors filters for **Learning**, **Competition**, and **Research & Open Projects**. Keep **Missions** as the hardware/flight archive, **Events**, **About**, and **Support**, with a persistent **Join AIAA** action. The logo returns Home.

The present split asks a newcomer to understand the organization's internal categories before choosing a path. Beginner and Advanced Rocketry are also called teams on Home and Purpose, while Capstone appears under Teams and Open Projects appears under Projects. A single hub can preserve these distinctions as helpful labels rather than competing menus. Missions is a useful second lens: a visitor can explore a rocket independently of learning how to join its team. IREC remains prominent through the featured mission and competition card without occupying two top-level positions.

## Verified current navigation

The live header has seven entries: **Home**, **IREC**, **Teams**, **Projects**, **Events**, **Sponsors**, **About**. IREC is duplicated as a direct header link and within Teams. Teams, Projects, Sponsors, and About are non-destination dropdown headings. The dropdown structure includes four levels for some IREC paths.

```
Home
  Alumni Spotlight
  Get Involved
IREC (direct shortcut)
Teams
  IREC
    IREC Subteams
      Embedded Team
      Propulsion Team
      Simulations Team
      Structures Team
    IREC Projects
      Generation 4 (2027)
      Magnolia (2026)
      Cloud (2025)
      UpDawg (2024)
  Design, Build, Fly
  Capstone
Projects
  Beginner Rocketry
  Advanced Rocketry
  RC Planes
  Open Projects
Events
Sponsors
  AIAA Sponsors
  How to Support Us
About
  AIAA Membership
  Community Outreach
  History
  Leadership
  Purpose
  Scholarships
```

Source: [live Home](https://aerospace.uga.edu/home), read in browser. The current navigation points to 27 distinct pages including Home. Root `/` serves Home too. Legacy routes surfaced by web search include `/about`, `/home/membership`, `/home/aiaa-membership`, and `/home/scholarships`; these are not the current header's routes. A web-tool cache miss was not treated as proof of a broken live page.

## Full route inventory and proposed destination

Retain all existing routes as redirects/aliases when a replacement deploys. The table recommends final destinations; it does not imply that current content should be removed.

| Current page and source | Proposed destination | Migration treatment |
|---|---|---|
| [Home](https://aerospace.uga.edu/home) | `/` | Landing page; logo returns here |
| [Get Involved](https://aerospace.uga.edu/home/get-involved) | `/join/` | Persistent primary action; retain interest/community links |
| [Alumni Spotlight](https://aerospace.uga.edu/home/alumni-spotlight) | `/about/alumni/` | Alumni stories; feature on Home |
| [IREC](https://aerospace.uga.edu/teams/irec) | `/teams/irec/` | Competition program, subteam overview, related missions |
| [Embedded](https://aerospace.uga.edu/teams/irec/irec-subteams/embedded) | `/teams/irec/embedded/` | Preserve technical detail and joining guidance |
| [Propulsion](https://aerospace.uga.edu/teams/irec/irec-subteams/propulsion) | `/teams/irec/propulsion/` | Preserve technical detail and leads |
| [Simulations](https://aerospace.uga.edu/teams/irec/irec-subteams/sims) | `/teams/irec/simulations/` | Expand abbreviation in route/label |
| [Structures](https://aerospace.uga.edu/teams/irec/irec-subteams/structures) | `/teams/irec/structures/` | Preserve technical detail and leads |
| [Generation 4 (2027)](https://aerospace.uga.edu/teams/irec/irec-projects/generation-4-2027) | `/missions/generation-4/` | Consistent provisional project name; do not invent flight results |
| [Magnolia (2026)](https://aerospace.uga.edu/teams/irec/irec-projects/magnolia) | `/missions/magnolia/` | Vehicle overview, subsystem explainers, payload, flight results |
| [Cloud (2025)](https://aerospace.uga.edu/teams/irec/irec-projects/cloud) | `/missions/cloud/` | Vehicle and I.M.P.U.L.S.E. research story |
| [UpDawg (2024)](https://aerospace.uga.edu/teams/irec/irec-projects/updawg) | `/missions/updawg/` | Vehicle and VIPER research story |
| [Design, Build, Fly](https://aerospace.uga.edu/teams/design-build-fly) | `/teams/design-build-fly/` | Competition program |
| [Capstone](https://aerospace.uga.edu/teams/capstone) | `/teams/capstone/` | Research pathway; link research projects to mission hosts |
| [Beginner Rocketry](https://aerospace.uga.edu/projects/beginner) | `/teams/beginner-rocketry/` | Learning pathway; admissions/application state |
| [Advanced Rocketry](https://aerospace.uga.edu/projects/advanced-rocketry) | `/teams/advanced-rocketry/` | Learning pathway; Level 2 overview |
| [RC Planes](https://aerospace.uga.edu/projects/rc-planes) | `/teams/rc-planes/` | Learning pathway; aircraft design/flying |
| [Open Projects](https://aerospace.uga.edu/projects/open-projects) | `/teams/open-projects/` | Research/open pathway; project listing and proposal form |
| [Events](https://aerospace.uga.edu/events) | `/events/` | Upcoming agenda, subscribe/open-calendar actions, dated archive |
| [AIAA Sponsors](https://aerospace.uga.edu/sponsors/sponsors) | `/support/sponsors/` | Sponsor recognition; sponsorship inquiry path |
| [Support Us](https://aerospace.uga.edu/sponsors/donations) | `/support/` | Donation and partnership instructions |
| [AIAA Membership](https://aerospace.uga.edu/about/aiaa-membership) | `/join/membership/` | Distinguish national AIAA membership from joining local programs |
| [Community Outreach](https://aerospace.uga.edu/about/community-outreach) | `/about/outreach/` | School-facing offer and contact action |
| [History](https://aerospace.uga.edu/about/history) | `/about/history/` | Milestone timeline |
| [Leadership](https://aerospace.uga.edu/about/leadership) | `/about/leadership/` | Current officers/program leads with term |
| [Purpose](https://aerospace.uga.edu/about/purpose) | `/about/` | Organization overview and mission |
| [Scholarships](https://aerospace.uga.edu/about/scholarships) | `/join/scholarships/` | Student opportunities/resources |

New hub routes: `/teams/` and `/missions/`. Filter choices should be shareable query URLs rather than entirely separate navigation trees. Preserve stable, readable URLs for detail pages. If changing the canonical URL is undesirable, implement this same organization over the existing routes.

## Important content and usability findings

1. **Joining is hidden below Home.** [Get Involved](https://aerospace.uga.edu/home/get-involved) is a valuable onboarding page: all majors and undergraduate, graduate, international, and transfer students are welcome. It states one general meeting monthly, project groups at 2–3 hours weekly, and higher competition commitment. Teams Interest Form, Open Projects Form, Discord, GroupMe, Instagram, and LinkedIn appear as equally weighted headings. Put a primary “Tell us your interests” action first, then pathways, then community links. National AIAA membership should be a separate explanatory step, with local participation requirements confirmed rather than assumed.

2. **Home omits current programs.** [Home](https://aerospace.uga.edu/home) gives direct program links for Beginner Rocketry, Advanced Rocketry, RC Planes, DBF, and IREC, but omits Open Projects and Capstone. [Purpose](https://aerospace.uga.edu/about/purpose) explicitly names Open Projects among six project teams and reports over 120 active members. Make the hub the complete inventory and feature representative opportunities on Home. Avoid summing Home's partially overlapping membership figures into a new total.

3. **Dates need explicit state.** [Beginner Rocketry](https://aerospace.uga.edu/projects/beginner) still advertises September 24–29 applications under a Fall 2026 label. Those dates are past as of the audit date. Use “Fall 2026 applications closed” only after confirming the published window's status; a safe prototype says “Fall 2026 application window: September 24–29” with a dated note and an interest/contact action. Do not fabricate the next cohort dates. Keep historical certification statistics visibly labeled as 2024/four-year-period claims.

4. **Events source is useful but lacks locations for many entries.** [Events](https://aerospace.uga.edu/events) embeds a live Google Calendar with 21 events from October 2026 into January 2027. Upcoming Beginner Rocketry entries show 6:30–8 p.m. on October 12/15 with “No location.” Add a clear agenda outside the embed, but pull from the authoritative calendar and display “Location to be announced” rather than inventing a room. Keep the calendar subscription action. Separate upcoming events from recap/news content and include years on recaps.

5. **IREC project naming is inconsistent.** Header navigation calls the forthcoming project “Generation 4 (2027),” [IREC's body](https://aerospace.uga.edu/teams/irec) calls it “??? (2027),” and the [detail page](https://aerospace.uga.edu/teams/irec/irec-projects/generation-4-2027) says “IREC // GENERATION 04” and “GEN 4.” Use Generation 4 consistently until a confirmed vehicle name exists. Describe it as in development, with no fabricated launch date or final performance.

6. **Published statistics conflict.** [IREC](https://aerospace.uga.edu/teams/irec) reports 2026 category placement of 2nd among 79; [Magnolia](https://aerospace.uga.edu/teams/irec/irec-projects/magnolia) says 2nd among 87. Magnolia's historical table gives 2025 overall denominator “170+”; [Cloud](https://aerospace.uga.edu/teams/irec/irec-projects/cloud) gives 193. For 2024 overall denominator, [Events](https://aerospace.uga.edu/events) gives 152, while Magnolia gives 158. Preserve the common confirmed-on-site placements but omit disputed denominators from promotional cards pending authoritative reconciliation. Do not silently decide which denominator is correct.

7. **Program-page depth varies greatly.** [RC Planes](https://aerospace.uga.edu/projects/rc-planes) has a short description and carousel; [Advanced Rocketry](https://aerospace.uga.edu/projects/advanced-rocketry) explains Level 2 but no clear joining action; [DBF](https://aerospace.uga.edu/teams/design-build-fly) begins with competition-wide statistics whose year is not stated. All program pages should have a compact standard overview: what you build, who can join, skills you learn, commitment, current schedule/contact, and one join action. Use “To be confirmed” where facts are unavailable.

8. **Research deserves cross-links rather than duplicated exposition.** [Capstone](https://aerospace.uga.edu/teams/capstone) connects aerospace senior design to HEART on Magnolia (2026) and experimental/computational I.M.P.U.L.S.E. teams on Cloud (2025). The [Open Projects page](https://aerospace.uga.edu/projects/open-projects) lists Rock n Roll w/NASA, Modular UAV, Collegiate Drone Racing, and IREC Flight Tracker, with an interest form. Both belong in the consolidated hub under Research & Open Projects. Link research stories to their mission hosts; reserve project detail pages for available, verified content.

9. **People and outreach are real pathways.** [Leadership](https://aerospace.uga.edu/about/leadership) publishes current officers and an interest form. [Alumni Spotlight](https://aerospace.uga.edu/home/alumni-spotlight) currently embeds an interview with Davis Jennings. [Outreach](https://aerospace.uga.edu/about/community-outreach) offers school STEAM nights with K–5 activities and supplies funded by AIAA. Put alumni and outreach under About, with homepage highlights and a clear school-contact action. Do not copy officers from the stale `/about` web-search cache; its names differ from current Leadership.

10. **Giving has multiple dependent steps.** [Support Us](https://aerospace.uga.edu/sponsors/donations) instructs donors to select College of Engineering and Engineering Enhancement Fund, then write “Direct to AIAA at UGA,” and email donation details to Michaela Collins. Preserve these instructions exactly in the migration until UGA confirms a simpler direct fund URL. A clear step-by-step support page is safer than a generic Donate button that loses the designation instructions. [Sponsors](https://aerospace.uga.edu/sponsors/sponsors) has an embedded recognition area; sponsor names/logos must be extracted and verified before claiming a complete migration.

## Visitor journeys and practical success criteria

| Visitor goal | Recommended path | Success criterion |
|---|---|---|
| “I'm new and want to build something” | Home → Join → choose learning/competition/research path → interest form | General interest form within one click from every page; options understandable without knowing IREC/DBF acronyms |
| “Which team matches my skills?” | Teams & Projects → filters/card → program or subteam | All seven program destinations discoverable in one hub; common comparison fields |
| “Show me your rockets and engineering” | Missions → vehicle → subsystem/payload story → related team | All four IREC vehicles searchable/browsable together; breadcrumbs and year tags |
| “When and where do you meet?” | Events → upcoming agenda → event/calendar | Current date/time/location or explicitly unknown location; timezone America/New_York |
| “I want to sponsor/donate” | Support → partnership/giving instructions → official UGA destination | Fund designation instructions retained; sponsor inquiry contact visible |
| “I represent a school” | About → Outreach → contact | K–5 offer and inquiry action visible without reading club history |
| “Who runs the organization?” | About → Leadership | Officers clearly distinguished from subteam leads; current academic-year term |
| “What happens after graduation?” | About → Alumni | Real published alumni story; no invented outcomes or testimonials |

## Recommended navigation and page hierarchy

```
Logo → Home
Teams & Projects → complete program hub
  Learning: Beginner Rocketry, Advanced Rocketry, RC Planes
  Competition: IREC, Design Build Fly
  Research & Open Projects: Capstone, Open Projects
  IREC detail: Embedded, Propulsion, Simulations, Structures
Missions → vehicle/project archive
  Generation 4 / Magnolia / Cloud / UpDawg
Events → upcoming agenda + past stories
About → purpose, leadership, history, alumni, outreach
Support → giving instructions, sponsors, partnership inquiry
Join AIAA (persistent action) → onboarding, interest form, resources
  National AIAA membership
  Scholarships
Footer → contact, social/community links, all hub links, source/accessibility info
```

Use one dropdown level maximum in the primary menu; list subteams on the IREC page and provide breadcrumbs on details. On mobile, expose the same labels in a simple disclosure menu; keep Join visible without opening nested menus. A program hub's filters should supplement a fully visible list, not conceal the only route to content.

## Content preservation and implementation notes

- Create a redirect manifest from all current routes above, plus discovered legacy aliases. Test internal links against the new routing model. Do not publish until domain/hosting ownership and deployment authority are concrete.
- Keep one source of truth for reusable rankings, vehicle metrics, program descriptions, leadership terms, and dates. Store source URL, verified date, and uncertainty for contested facts.
- Replace generic “Carousel image” alt text with meaningful descriptions for informational images; decorative images can have empty alt text. Use one page H1 followed by consistent H2/H3 headings; current mission/history pages have repeated H1s.
- Native HTML should render essential information independently of third-party iframes. Retain calendar/video links as progressive enhancements. Some current sponsor/Gen 4/Alumni content is iframe-based and must be inspected before full migration completeness is claimed.
- Make motion optional via reduced-motion preferences, include keyboard-operable controls, and avoid effects that distort essential navigation/form text. Keep scientific/engineering motion labeled as illustration unless sourced from actual measurements.
- A static list of upcoming events will become stale: connect to the existing public calendar or keep an explicit “Updated” date and calendar fallback.

## Limitations

This is an evidence-based structure/content review, not a user-testing study. Navigation and representative live program/content pages were read directly, and all 27 current header page routes were inventoried. Embedded content was only partly inspectable; external interest forms were identified but not submitted or exhaustively tested. Menu nesting was read from live DOM structure, with no claim that every hover/focus/mobile interaction was fully tested. Source conflicts were recorded rather than repaired with unsupported guesses.

## October 9 integration revision

The second iteration adds Outreach directly to the main menu, renames Support Us, puts Magnolia before the program choices, and retains short Events breadcrumbs. The IREC hub now exposes all eight documented system areas. All four mission pages contain their system stories locally, replacing original-page fallbacks. Current mission naming uses Church with the existing Generation 4 route retained.

The live calendar agenda replaces the dated event snapshot. UGA donation instructions and business contact details are copied into the giving page. General meetings follow the user's correction of two per semester. Logos, selected team photos and engineering figures, sponsor logos, a native leadership directory, actual vehicle models, and historical recorder data are integrated.

The engineering report contains no Magnolia competition totals. The organizer's final score roster supports 80 ranked 10K COTS entries. The obsolete conflicting-count paragraph has been removed. Full private reports remain outside the website.


## October 10 annotation revision

The program hub now contains eight pathways: seven learning/competition/research programs plus Community Outreach, which links directly to the existing school STEM/STEAM outreach page. The IREC directory presents seven subsystem teams through photographic and engineering-image cards. Recovery is documented as a flight system rather than an independent team. Mission cards precede the archive gallery and retain full rockets and heads. Beginner photography is curated to 11 images. Program snapshots omit the removed generic pathway, time, and location placeholders.
