# Arcade links

Whenever you update any game, refresh its Arcade launch URL in the same change. Use a new release version in the query string so returning players load the updated game. Keep the cover and Play button in sync in `arcade/library.js`, and bump the `library.js` version in `arcade/index.html`.

Update any matching campaign launch links as well. Check the campaign button in `arcade/index.html`, the simulation iframe in `arcade/game.js`, and the finale links in `race.js` as applicable. Bump the versions of changed scripts in every page that loads them.

Preserve game, controls, language, campaign and finalist parameters. Verify the updated links in French and English before deployment.
