import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';

const brandDir = path.resolve('public/brand');
const files = fs.readdirSync(brandDir).filter(f => f.endsWith('.svg'));

for (const file of files) {
  const svgPath = path.join(brandDir, file);
  const pngPath = path.join(brandDir, file.replace('.svg', '.png'));
  const svg = fs.readFileSync(svgPath, 'utf-8');

  const resvg = new Resvg(svg, {
    fitTo: {
      mode: 'width',
      value: 1024,
    },
    background: 'rgba(0, 0, 0, 0)', // Truly transparent alpha channel
  });

  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();

  fs.writeFileSync(pngPath, pngBuffer);
  console.log(`Rendered: ${file} -> ${path.basename(pngPath)} (1024x1024)`);
}

// Also generate the main public logos
// logo.png: Refined version for website use (logo-white.png for dark theme app, or logo-primary.png)
// Let's create both:
// 1. public/logo.png: Primary brand symbol (White center + Royal Blue + Cyan brackets, ideal on dark & versatile)
const whiteSvg = fs.readFileSync(path.join(brandDir, 'logo-white.svg'), 'utf-8');
const primarySvg = fs.readFileSync(path.join(brandDir, 'logo-primary.svg'), 'utf-8');
const faviconSvg = fs.readFileSync(path.join(brandDir, 'favicon.svg'), 'utf-8');

const renderPng = (svgContent, width) => {
  const r = new Resvg(svgContent, {
    fitTo: { mode: 'width', value: width },
    background: 'rgba(0, 0, 0, 0)',
  });
  return r.render().asPng();
};

fs.writeFileSync('public/logo.png', renderPng(whiteSvg, 1024));
fs.writeFileSync('public/logo-primary.png', renderPng(primarySvg, 1024));
fs.writeFileSync('public/logo-navy.png', renderPng(fs.readFileSync(path.join(brandDir, 'logo-navy.svg'), 'utf-8'), 1024));
fs.writeFileSync('public/favicon.png', renderPng(faviconSvg, 128));
fs.writeFileSync('public/favicon.ico', renderPng(faviconSvg, 64));

// Standard favicon suite sizes
const faviconSizes = [16, 32, 64, 128];
for (const size of faviconSizes) {
  const buf = renderPng(faviconSvg, size);
  fs.writeFileSync(path.join(brandDir, `favicon-${size}.png`), buf);
  fs.writeFileSync(`public/favicon-${size}.png`, buf);
  console.log(`Rendered favicon: favicon-${size}.png (${size}x${size})`);
}

console.log('Successfully generated all 1024x1024 transparent PNGs and favicons!');
