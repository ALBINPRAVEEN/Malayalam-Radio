# Malayalam Radio

A lightweight directory of Malayalam radio broadcasters across Kerala, the Gulf and Canada. Search stations, filter by region, and save favorites in your browser. Stations with compatible player pages can be opened in the app. Other stations link to the broadcaster.

Select **Listen here** for stations with an official provider-controlled player. Each player is loaded only after a listener chooses a station; closing it removes the embed. For stations without a supported player, the original broadcaster link remains. No streams are extracted, proxied, or hosted by this project. Playback, broadcasts, ads, availability and regional restrictions are controlled by the source.

## Development

Run `npm test` to validate station URLs, categories and search. Serve the `site/` directory using any static web server. Vercel runs the tests before publishing that directory.

- `site/index.html` — accessible station directory
- `site/stations.js` — maintained broadcaster links and filters
- `site/app.js` — search, region filters and local favorites
- `site/styles.css` — responsive styles
- `tests/stations.test.js` — automated data and filtering tests

Originally created by Albin Praveen; earlier radio-jukebox version was inspired by [Aperka](https://github.com/aperkaz).
