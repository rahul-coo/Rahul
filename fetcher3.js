import fs from 'fs';

async function run() {
  try {
    const res = await fetch('https://acharyashailesh.com.np/');
    const text = await res.text();
    const styleBlocks = text.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
    if(styleBlocks) {
      styleBlocks.forEach((b, i) => {
        const clean = b.replace(/@font-face\s*{[^}]*}/g, '');
        console.log(`--- Block ${i} ---`);
        console.log(clean);
      });
    }
  } catch(e) {
    console.error(e);
  }
}
run();
