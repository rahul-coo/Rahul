import fs from 'fs';

async function run() {
  try {
    const res = await fetch('https://acharyashailesh.com.np/');
    const text = await res.text();
    const styles = text.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    if(styles) {
      console.log(styles[1].substring(0, 4000));
      console.log("----");
      console.log(styles[1].substring(styles[1].length - 4000));
    }
  } catch(e) {
    console.error(e);
  }
}
run();
