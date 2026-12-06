import type { MapDefinition } from '../lib/types';

const layer = (id: string, title: string) => ({
  id,
  title,
  dataUrl: `/data/greyhawk/${id}.json`,
});

/**
 * The Flanaess on Darlene's 1980 World of Greyhawk map, from the hex-free
 * "Digital Darlene" vector edition. Settlement markers come from the map's own
 * symbols (capital / free city / city / walled & unwalled town); realms sit at
 * their map labels; sites are hand-placed adventure locations (approximate).
 *
 * Scale: the source hex grid is 30 miles flat-to-flat = 99.90 px here.
 */
export const greyhawk: MapDefinition = {
  id: 'greyhawk',
  title: 'World of Greyhawk',
  pageTitle: 'Greyhawk Map',
  blurb:
    'The Flanaess, home of D&D’s original campaign setting, on Darlene’s classic 1980 map. Markers link to the Greyhawk wikis.',
  cardImage: '/images/greyhawk.jpg',
  image: {
    width: 12849,
    height: 9707,
    tilesUrl: 'https://loremaps.github.io/LoreMaps-Greyhawk-Tiles/Tiles',
    tileFormat: 'webp',
    metersPerPixel: 483.29,
    attribution:
      'Map data <a href="https://batintheattic.blogspot.com/2021/12/happy-needfest-digital-darlene-greyhawk.html">Darlene &amp; Bat in the Attic</a>, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC-BY-NC-SA</a>',
  },
  layers: [
    layer('capitals', 'Capitals'),
    layer('freecities', 'Free Cities'),
    layer('cities', 'Cities'),
    layer('towns', 'Towns'),
    layer('realms', 'Realms'),
    layer('sites', 'Sites'),
  ],
  content: {
    type: 'mediawiki',
    apiUrl: 'https://greyhawk.fandom.com/api.php',
    baseUrl: 'https://greyhawk.fandom.com',
    // The Great Library of Greyhawk is far more complete, but sits behind a
    // Cloudflare challenge (no API access), so it's offered as a link only.
    fallbackPageUrl: 'https://greyhawkonline.com/greyhawkwiki/{title}',
    attribution: 'Info <a href="https://greyhawk.fandom.com">Greyhawk Wiki</a>',
  },
};
