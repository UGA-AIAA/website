# Website annotation review — batch 1

Implemented from the annotated Google Sites preview:

1. Sponsor ribbon: use the original color logo files on white instead of converted reverse artwork. This removes the light artifacts visible in the Onshape and Gulfstream versions. The existing assets are reused without altering their pixels; the automatic ribbon and pause control remain.
2. Coverage: show the College of Engineering article's actual title, publication date (July 24, 2026) and a clear report link. Source: https://engineering.uga.edu/uga-rocketry-shoots-for-the-stars-at-irec-2026/
3. LinkedIn: rename the broader section to “AIAA at UGA on LinkedIn.”
4. Instagram: replace the profile grid with a full preview of the newest post visible on the public profile during review, “UGA Rocketry Wrapped 2026,” December 3, 2026. Source: https://www.instagram.com/aiaa_uga/p/DggD4VWGlAr/
5. Team directory: remove the selected introductory paragraph.
6. Beginner Rocketry: retain “Any major. No experience necessary” and explicitly mention working toward NAR Level 1 high-power certification. Certification is conditional on completing the applicable NAR requirements, not guaranteed by joining.

The Instagram post is an editorial selection, not an automatic latest-post feed. Future automatic selection needs an authenticated Instagram API connection or another approved integration. No credential is present in the public repository. The selected preview is maintained in `homepageUpdates()` in `dist/enrich.js`. The Google Sites announcement banner is managed separately from the GitHub source; the requested full preview is inside the redesign rather than that text-only banner.

Validation: production build, local links, security checks (including negative fixtures) and whitespace checks pass. The build produces 34 canonical pages and 26 aliases; all 517 local anchor references resolve.
