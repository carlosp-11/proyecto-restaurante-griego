// Art direction crops for the featured images of the detail pages.
// Run once after changing a source photo: npm run crop
import sharp from 'sharp';

const crops = [
  // square crop for phones, centred on the dish
  { src: 'moussaka-1200.jpg', out: 'moussaka-square.jpg', left: 40, top: 0, width: 896, height: 896 },
  { src: 'souvlaki-1200.jpg', out: 'souvlaki-square.jpg', left: 100, top: 0, width: 896, height: 896 },
  // wide crop for large screens, a band across the dish
  { src: 'moussaka-1200.jpg', out: 'moussaka-wide.jpg', left: 0, top: 180, width: 1200, height: 600 },
  { src: 'souvlaki-1200.jpg', out: 'souvlaki-wide.jpg', left: 0, top: 150, width: 1200, height: 600 },
];

for (const { src, out, ...area } of crops) {
  await sharp(`src/img/${src}`).extract(area).jpeg({ quality: 90 }).toFile(`src/img/${out}`);
  console.log(`${out} ${area.width}x${area.height}`);
}
