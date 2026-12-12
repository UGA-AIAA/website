# Aerospace presentation redesign

The direction combines an institutional information hierarchy with dark photographic chapters and lighter engineering documents. UGA branding, original team photographs and research records remain the source of the site's identity.

Reference sites reviewed:

- https://lockheedmartin.com/en-us/index.html — descriptive navigation and separate capability, people and news sections.
- https://hermeus.com/ — vehicle-centered presentation with annotated components and specifications.
- https://swamplaunch.org/ — named student projects, sponsors and practical joining information.

These references informed hierarchy and composition. Their copy, logos, photographs and proprietary models are not copied into this site.

## Changes

- Replace repeated numbered product cards with an image-led team index and plain activity descriptions.
- Use a conventional Helvetica/Arial font stack, removing the condensed display font and remote font requests.
- Set a larger photographic masthead; preserve the full Magnolia team image, including all faces, at every width.
- Remove hidden decorative coordinates, scroll prompts and the generic ignition illustration from the homepage.
- Alternate dark news/vehicle chapters with pale sponsor, team directory and engineering-study surfaces.
- Replace vague catchphrases in mission summaries, headings and 19 photograph captions, as well as gallery headings with concrete descriptions.
- Display existing research-paper links within mission system articles.
- Preserve embedded social posts, the automatic slideshow, sponsor marquee, interactive schematic, keyboard access and reduced-motion controls.
- Label the rocket anatomy as a concept schematic rather than a measured engineering drawing; point the airbrakes upward.

The audit addresses visible generic patterns; it does not establish whether any prior asset or text was AI-authored. Engineering drawings and real team photographs are retained, and no generated photographic content is introduced.

## Validation

Run the shared production checks:

```
node build.mjs
python3 verify-site.py
python3 scripts/verify-security.py
python3 scripts/prepare-pages.py /website
```

The local build produced 34 canonical pages and 26 aliases, checked 517 local anchor references without errors, and passed the security gate with negative fixtures rejected. The cloud browser cannot connect to this workspace's localhost, so rendered verification uses the deployed GitHub Pages output. GitHub's protected PR validation remains required before deployment.

Post-deployment browser verification confirmed the redesigned masthead, working competition filter (two teams), rocket Payload navigation to the IREC section, and loaded Instagram and LinkedIn embeds. A follow-up removes unsupported decorative arrow glyphs, keeps complete team thumbnails visible, and increases metadata text size. The Google Sites wrapper still requests the correct Pages URL; its embedded HTML can lag behind the direct site during the host’s ten-minute cache window.
