# Aerospace at UGA: interaction and animation references

Research checked 9 October 2026. The three requested sites were opened in the browser and their visible interactions were inspected. These references inform original design; no third-party code, animations, brand graphics, photographs, or CAD assets were copied.

## Verified references

### UGA Small Satellite Research Laboratory

Source: https://smallsat.uga.edu/

Observed: dark surface, bright type, restrained red/pink accents, fixed navigation, and an **Anatomy of a CubeSat** interface with six stages. Activating Next Step changed “Fully Assembled CubeSat” (1/6) to “Solar Panels” (2/6), updated the explanatory text, and changed the hardware view to expose the frame underneath the exterior. This is a tangible educational interaction, rather than decoration alone. The homepage also has a statistics area; the initial accessibility snapshot showed zero values, so do not copy or rely on those figures.

Adaptation: an original selectable systems explorer for a UGA rocket, with Airframe, Recovery, Avionics, Propulsion, and Payload controls. Each selection highlights a schematic component and changes a short explanatory panel. A CubeSat/spacecraft version can represent the broader program without claiming UGA owns any unverified current hardware. Use a labeled schematic unless team-approved CAD is supplied. Separate buttons are more discoverable than forcing visitors to drag or scroll through every stage.

### UF Swamp Launch

Source: https://swamplaunch.org/

Observed: a high-contrast space-themed hero with a centered rocket, a “Scroll to Launch” cue, star field, blue/green glow, and orange accents. After scrolling, the rocket moves above the viewport while an elongated exhaust/trajectory line bridges the hero into the following content. The Milestones area arranges event labels along a luminous curved line. The page connects these effects to practical team, sponsor, joining, and location information. Sponsor tiers are named for atmospheric layers.

Adaptation: a short visual flight path joining hero and Projects, or an upward-tracing section progress line. An original “Mission milestones” timeline should offer both a compact chronological list and a visual arc. This should not trap scrolling or make a visitor traverse a large empty cinematic section to reach meeting/application details. Date/status text should remain ordinary selectable text and must reflect verified UGA records.

### Hermeus

Sources: https://www.hermeus.com/ and https://hermeus.com/propulsion

Observed on the homepage: a large rear aircraft/engine visual with an adjacent small tagline that ripples and blurs as though seen through the exhaust. Successive screenshots show changing distortion. Read-only inspection of the rendered DOM confirms a looping, autoplay SVG-rendered Lottie element with class `hero_distorted_text`, beside a static aircraft AVIF. It is therefore accurate to describe this as an exhaust/heat-shimmer visual; the site does not establish that the effect is an actual pressure-gradient computation. The propulsion page also presents a branching engine roadmap and a sequential photo-led development story with date/engine rails.

Adaptation: an original low-amplitude exhaust shimmer on a decorative duplicate of one short display phrase. Keep the semantic heading crisp, visible, and selectable outside the effect. A limited SVG noise/displacement region can supply the feel without a large WebGL scene. Label an educational flow-field illustration as conceptual unless supported by actual simulation data. Do not describe decorative distortion as scientific CFD.

## Additional useful references

- **NASA’s Eyes:** https://science.nasa.gov/eyes/ and https://eyes.nasa.gov/apps/orrery/?source=solar-system. NASA documents interactive 3D visualization of real missions and Earth observations. Useful principle: show context, scale, and a selectable object, then let a person inspect details. UGA adaptation: a simple mission/discipline map with selected projects and a static list equivalent. No live orbital tracking should be implied without a real data source. Verified from NASA’s official description, not a comprehensive UI test.
- **SpaceX Starship overview:** https://www.spacex.com/vehicles/starship/. The official page pairs vehicle imagery with compact specifications and offers Raptor/Raptor Vacuum selector controls. Useful principle: swap one relevant detail panel while keeping the visual/specification relationship constant. UGA adaptation: mission cards with **Goal / What students build / Get involved** tabs, or component cards with a small diagram and verified facts. Reference content was read through the web tool; no claim about a specific scroll animation is made.

## Recommended original interaction set

| Priority | Interaction | Where it helps | Proposed behavior |
| --- | --- | --- | --- |
| First prototype | Systems explorer | Projects / student design teams | Button-controlled rocket schematic highlights the chosen subsystem, with concise content and a direct project link. |
| First prototype | Flight-path timeline | Program history / project milestones | Date buttons reveal milestone cards; all entries also appear in an accessible chronological list. |
| First prototype | Exhaust shimmer | Hero visual or a single propulsion feature | Subtle noise/displacement on decorative art or a short duplicate phrase; stops after a few seconds or has a persistent motion toggle. |
| First prototype | Mission map | Overview of the broader aerospace program | Orbit-like lines connect Aviation, Space, Research, and Student Teams; ordinary link cards carry every destination. |
| Later | Scroll-to-explode CAD | Project detail pages | Optional “Explore the vehicle” control loads approved lightweight CAD; step controls remain available. |
| Later | Flight replay | Validated launch story | A play/pause scrubber follows logged altitude/velocity and associated photos; synthetic sample data clearly labeled. |
| Later | Research lens | Research and facilities | Before/after or layer toggle for optical imagery, thermal maps, manufacturing sections; plain captions explain the change. |
| Later | Build log constellation | News / student stories | Tags filter cards by project, skill, and year; subtle connection lines emphasize relationships without replacing the card list. |

These are proposed designs, not observed features on all reference sites. The prototype should prove navigation and information hierarchy before adding several simultaneous motion systems.

## Motion and performance requirements

- Keep navigation, meeting times, application steps, contact details, and reading text stable. Animation should clarify one topic at a time.
- Honor `prefers-reduced-motion` on initial load and when the operating system preference changes. Provide a visible site motion toggle that persists locally. Reduced motion uses instant state changes and a static hero, not a stripped content experience.
- A self-starting visual that lasts more than five seconds alongside other content needs a pause, stop, or hide mechanism under WCAG 2.2 SC 2.2.2. Prefer a brief entrance that settles, or a persistent **Pause motion** button. A hover-only pause does not meet the intent.
- Keyboard and touch users must reach every explorer stage. Use native buttons, clear focus, labeled controls, and a stable reading order. Avoid hover-only tooltips and information conveyed only through color or motion.
- Content is present before animation initializes. The static page remains navigable if JavaScript or media loading fails.
- Prefer inline SVG/CSS for the first version. Bound any displacement filter to a small region. Stop requestAnimationFrame and media playback when offscreen or when the document is hidden. Lazy-load 3D and heavy video after explicit interaction; provide a compressed static poster first.
- Avoid whole-page smooth-scroll interception, pinned sequences that delay content, full-screen cursor trails, aggressive parallax, flicker, and multiple competing loops. Test ordinary mobile scrolling and slower devices.
- Treat a 60 fps desktop effect as a design target, not a verified performance claim. Record measured load and responsiveness during implementation.

Official guidance: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html ; https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html (SC 2.3.3 is Level AAA; disabling non-essential interaction motion remains a recommended design goal) ; https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion .
