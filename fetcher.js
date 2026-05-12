import fs from 'fs';

async function run() {
  try {
    const res = await fetch('https://acharyashailesh.com.np/');
    const text = await res.text();
    // try to find CSS links
    const matches = text.match(/<link[^>]*rel="stylesheet"[^>]*>/gi);
    console.log("Stylesheets:", matches);

    // Extract inline styles if any
    const styles = text.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
    if(styles) console.log("Inline styles length:", styles[0].length);

    // Grab body classes
    const bodyClass = text.match(/<body[^>]*class="([^"]*)"/i);
    console.log("Body classes:", bodyClass ? bodyClass[1] : "None");

    // Grab first few elements classes
    const tagsWithClasses = text.match(/<[a-z]+[^>]*class="[^"]*"[^>]*>/gi);
    if(tagsWithClasses) {
      console.log("Sample tags with classes:");
      tagsWithClasses.slice(0, 10).forEach(t => console.log(t));
    }
  } catch(e) {
    console.error(e);
  }
}
run();
