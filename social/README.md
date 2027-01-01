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
