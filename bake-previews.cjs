const { chromium } = require("playwright-core");
const fs = require("node:fs");
const code = require("esbuild").buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: `
import {models,selectModel,setupModel} from './catalog';
import {studio,photo,stockPaint} from './studio';
const viewer=studio(896);
window.bake=()=>{
 const files={};
 for(const m of models){
   const cfg={layout:5};selectModel(cfg,m.id);
   for(const paint of m.id==="car0"?[stockPaint(m),"#1548df"]:[stockPaint(m)]){
    const file=photo(m,paint);
    if(!files[file])files[file]=viewer.render(m,setupModel(cfg,m),paint).toDataURL("image/webp",.93).split(",")[1];
   }
 }
 viewer.dispose();return files;
}`,
  },
  bundle: true,
  write: false,
}).outputFiles[0].text;
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--mute-audio", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ content: code });
    const files = await page.evaluate(() => window.bake());
    for (const [name, data] of Object.entries(files)) {
      if (!/^preview-\w+\.webp$/.test(name) || data.length < 2000)
        throw Error(name);
      fs.writeFileSync(
        __dirname + "/docs/" + name,
        Buffer.from(data, "base64"),
      );
    }
    console.log(Object.keys(files).length, "vehicle images baked");
  } finally {
    await browser.close();
  }
})();
