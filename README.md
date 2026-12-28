# Malayalam Radio

A lightweight directory of Malayalam radio broadcasters across Kerala, the Gulf and Canada. Search stations, filter by region, and save favorites in your browser. Station links open the broadcasters' own websites; playback availability depends on the broadcaster.

The previous version depended on aging hard-coded streams, insecure HTTP, and third-party proxy URLs. This version uses official station website links instead of proxying or rehosting audio. No service keys, dependencies, or accounts are needed.

## Development

Run `npm test` to validate station URLs, categories and search. Serve the `site/` directory using any static web server. Vercel runs the tests before publishing that directory.

- `site/index.html` — accessible station directory
- `site/stations.js` — maintained broadcaster links and filters
- `site/app.js` — search, region filters and local favorites
- `site/styles.css` — responsive styles
- `tests/stations.test.js` — automated data and filtering tests

Originally created by Albin Praveen; earlier radio-jukebox version was inspired by [Aperka](https://github.com/aperkaz).
