import fs from 'fs';
import path from 'path';

async function download() {
  fs.mkdirSync('public', { recursive: true });
  const url = "https://github.com/rahulkumar01.png";
  const res = await fetch(url);
  if (res.ok) {
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync('public/profile.jpg', buffer);
    console.log('Downloaded github image to public/profile.jpg');
  }
}
download();
