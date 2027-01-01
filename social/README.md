# Instagram posts (StatsTech Solutions)

Weekly posts for Instagram @statstechsolutions.in, scheduled through Buffer.

- One folder per week (`2027-w01`, ...) with the 1080 × 1080 images and `posts.json`.
- Make images: `node social/make_posts.js social/<week>/posts.json social/<week>`
  Each post in `posts.json`: `f` (file name), `kicker`, `h` (headline, `<br>` and `<em>` allowed),
  `p`, `chips` (list), `a` / `b` (dark and bright background colours), `art`
  (`web`, `app`, `social`, `chart` or `plans`), and `caption` (the Instagram text).
- After pushing, Buffer fetches each image from its raw.githubusercontent.com address.
- Rules: only real services, packages and projects from solutions/index.html. No prices,
  offers, numbers, client names or reviews that the owner has not given.

## Posting (image posts only)

1. `list_posts` in Buffer, so topics and dates don't repeat. Rotate through the services,
   the packages and the portfolio (see CLAUDE.md "Content rules").
2. Write `social/<year>-w<week>/posts.json`, run `make_posts.js`, look at each image and fix any overlap.
3. Commit and push to `claude/dreamy-turing-s5jrp2`, then `upload_asset` each image from
   `https://raw.githubusercontent.com/abbastatistician2026-a11y/StatsTech/claude/dreamy-turing-s5jrp2/social/...`
4. `create_post`: schedulingType `automatic`, mode `customScheduled`, `dueAt` 19:00 +05:30,
   metadata.instagram `{type: "post", shouldShareToFeed: true}`, alt text on the image.
   Every caption ends with WhatsApp +91 96292 41132, solutions.statstech.in and 4-6 hashtags,
   including #StatsTechSolutions.
5. Save the Buffer post ids in `posts.json` and push again.

## Paused: videos

The owner paused videos: the free AI voices (edge-tts) didn't sound real enough. The tools are kept
for later. `build_reel.py` makes a voiced reel, `dub_reel.py` makes one video with several
language tracks, `burn_subs.js` adds subtitles, and `story_01.html` is the story template.
Finished files are in `reels/`. A real human voice or a paid AI voice is the next step.
