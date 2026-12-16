import {transform} from 'esbuild';
import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,copyFile,readdir,lstat,unlink} from 'node:fs/promises';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';

const read = name => readFile('dist/' + name, 'utf8');
const scripts = ['frames.js','app.js'];
const styles = ['style.css','collage.css'];
const assets = ['contoh.png','kolase.png','logo.svg','nunito.ttf','OFL.txt'];
const joinSources = async (files,separator) => (await Promise.all(files.map(read))).join(separator);
const options = {minify:true, sourcemap:false, legalComments:'none', charset:'utf8'};
const js = await transform(await joinSources(scripts,'\n;\n'),{
  ...options, loader:'js', format:'iife', target:'es2020'
});
const css = await transform(await joinSources(styles,'\n'), {...options,loader:'css'});
new Script(js.code);
assert.doesNotMatch(js.code,/sourceMappingURL|sourcesContent|function frameArt/);
const name = (code,ext) => 'ree-' + createHash('sha256').update(code).digest('hex').slice(0,12) + '.' + ext;
const script = name(js.code,'js'), style = name(css.code,'css');
const html = (await read('index.html'))
  .replace(/<link rel="stylesheet" href="style.css">\s*<link rel="stylesheet" href="collage.css">/,'<link rel="stylesheet" href="'+style+'">')
  .replace(/<script defer src="frames.js"><\/script>\s*<script defer src="app.js"><\/script>/,'<script defer src="'+script+'"></script>');
assert(html.includes(script) && html.includes(style));
assert.doesNotMatch(html,/frames\.js|app\.js|style\.css|collage\.css/);
await mkdir('publish/assets',{recursive:true});
for (const dir of ['publish','publish/assets']) {
  assert(!(await lstat(dir)).isSymbolicLink());
}
for(const file of await readdir('publish')){
  if(/^ree-[0-9a-f]{12}\.(js|css)$/.test(file)) await unlink('publish/'+file);
  else assert(['assets','index.html'].includes(file),'Unexpected output file '+file);
}
for(const file of await readdir('publish/assets'))assert(assets.includes(file),'Unexpected asset '+file);
for(const file of assets)await copyFile('dist/assets/'+file,'publish/assets/'+file);
await writeFile('publish/'+script,js.code);
await writeFile('publish/'+style,css.code);
await writeFile('publish/index.html',html);
console.log('Ready:', script, style, assets.length, 'assets');
