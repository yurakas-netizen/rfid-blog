import { generateAndWriteStaticManifests } from '../src/manifest.js';

const { manifest, files } = generateAndWriteStaticManifests();
console.log(
  `[manifest] Generated ${files.join(', ')} (${manifest.stats.totalEntities} entities: ${manifest.stats.products} products, ${manifest.stats.articles} articles)`
);
