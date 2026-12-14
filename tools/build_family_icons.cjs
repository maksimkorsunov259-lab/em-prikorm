// Family app icon component. All measurements are in ЕмПрикорм's 512-unit grid.
// Run with Node, Playwright and Chromium. No network or source bitmaps are needed.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const themes = {
  'dyshu-diary': {
    symbol: lungs, background:['#ffffff','#edfaff','#d9f2fc'],
    ring:['#72e6ff','#37bdff','#0a90fa','#006eda'], plus:['#5fdaff','#16b1ff','#0875ee'], steps:['#70e8fa','#1db4ec','#047ac9']
  },
  'em-moloko': {
    symbol: milk, background:['#ffffff','#fffaf0','#fff0d6'],
    ring:['#ffe8b5','#ffca82','#f09a48','#c56827'], plus:['#ffd998','#f6a14a','#d66c20'], steps:['#ffdfa9','#f9ad59','#d67428']
  },
  'em-yaytso': {
    symbol: egg, background:['#ffffff','#fffbed','#ffefbe'],
    ring:['#ffe964','#ffca1c','#ffa20a','#fa8004'], plus:['#ffe354','#ffb600','#f28a04'], steps:['#ffeb82','#ffc12a','#f18a04']
  },
  'em-prikorm': {
    symbol: bowl, background:['#ffffff','#fff7e9','#ffdfbc'],
    ring:['#a5e444','#c1dd26','#ff911c','#fb5b20'], plus:['#ffe254','#ffac10','#ff7800'], steps:['#b4da63','#70a933','#377b1b']
  },
  'ne-krapiva': {
    symbol: wheals, background:['#ffffff','#fff6f6','#ffe4ea'],
    ring:['#ffb5ac','#ff8b8e','#ff6383','#f02e61'], plus:['#ffb1a1','#ff7471','#fa364f'], steps:['#ffb0b2','#ff7389','#f13461']
  }
};
const steps = [[285,403,88,51,14],[349,351,80,46,13],[405,298,68,47,12]];
const ring = 'M309 77 C239 46 130 86 77 162 C9 259 34 369 113 426 C156 457 214 467 258 450 C276 443 270 419 252 420 C164 432 78 344 99 240 C116 160 206 99 295 115 C324 120 331 86 309 77Z';
const arc = 'M397 178 Q444 222 446 288 Q414 282 397 298 Q419 238 397 178Z';
const plus = 'M395.5 83V153 M359 118H432';
const paint = id => 'url(#'+id+')';
function gradient(id, colors, coords='x1="0%" y1="0%" x2="75%" y2="100%"', radial=false) {
  const kind = radial ? 'radialGradient' : 'linearGradient';
  const stops=colors.map((color,i)=>{
    const [hex,offset=i/(colors.length-1),opacity=1]=Array.isArray(color)?color:[color];
    return '<stop offset="'+offset+'" stop-color="'+hex+'" stop-opacity="'+opacity+'"/>';
  });
  return '<'+kind+' id="'+id+'" '+coords+'>'+stops.join('')+'</'+kind+'>';
}
const radial = (name, colors, coords='cx=".32" cy=".22" r=".85"')=>gradient(name,colors,coords,true);
const curve = (d,fill,attrs='')=>'<path d="'+d+'" fill="'+fill+'" '+attrs+'/>';
function frame() {
  return `<g id="frame">
    <path d="${ring}" fill="url(#ring)"/>
    <path d="M309 80 C233 49 128 94 79 166 C27 242 25 322 89 399" fill="none" stroke="url(#rim)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="${arc}" fill="url(#tail)"/>
    <g stroke-linecap="round" fill="none">
      <path d="${plus}" stroke="url(#plus)" stroke-width="36"/>
      <path d="M381 93V83 Q382 69 396 69 M345 118 Q346 103 361 103 H375" stroke="#fff" opacity=".38" stroke-width="3.5"/>
      <path d="M416 103 H432 Q440 103 444 111" stroke="#fff" opacity=".32" stroke-width="3"/>
    </g>
    ${steps.map(([x,y,w,h,r])=>`<g transform="translate(${x} ${y})">
      <rect width="${w}" height="${h}" rx="${r}" fill="url(#step)"/>
      <rect x="2" y="2" width="${w-4}" height="${h-4}" rx="${r-2}" stroke="url(#rim)" stroke-width="2.6" fill="none"/>
    </g>`).join('')}
  </g>`;
}

function milk() {
  return `<defs>
    ${radial('drop',['#fffef8','#fff3de','#f5cca0','#cc7931'],'cx=".32" cy=".32" r=".76"')}
    ${gradient('cream',['#ffeed0','#ffdfa5','#e4a258'])}
  </defs>
  ${curve('M246 149 C244 149 241 153 238 157 C196 214 158 245 158 293 A88 88 0 0 0 334 293 C334 244 292 205 254 156 Q249 149 246 149Z',paint('drop'),'stroke="url(#cream)" stroke-width="4"')}
  ${curve('M238 177 C223 218 187 248 188 298 Q188 333 214 353 C185 346 168 320 170 291 C172 249 211 210 238 177Z','#fff','opacity=".92"')}
  ${curve('M219 361 Q291 378 319 297 Q314 341 277 357 Q252 369 219 361Z','#fff4db','opacity=".44"')}`;
}
function egg() {
  return `<defs>${radial('egg',['#fff2a0','#ffde49','#ffb50a','#ff8300'],'cx=".29" cy=".12" r=".9"')}</defs>
    ${curve('M246 147 C199 147 152 230 152 287 C152 344 195 380 246 380 C297 380 340 344 340 287 C340 230 293 147 246 147Z',paint('egg'))}
    ${curve('M167 275 C169 227 209 161 240 159 Q212 179 194 226 Q181 270 167 275Z',paint('gloss'))}`;
}
function lungs() {
  const left='M218 188 C202 178 180 202 158 235 C137 266 124 316 135 343 Q143 366 169 362 C196 358 221 341 226 316 Q231 302 227 279 L227 216 Q227 196 218 188Z';
  return `<defs>${gradient('lung',['#87e8ff','#3cbaff','#0074ec'],'x1=".3" y1="0" x2=".55" y2="1"')}
    ${gradient('air',['#8eefff','#24b7fa'])}</defs>
    <rect x="236" y="147" width="20" height="92" rx="10" fill="url(#air)"/>
    ${[false,true].map(flip=>`<g transform="${flip?'translate(492 0) scale(-1 1)':''}">
      ${curve(left,paint('lung'))}
      ${curve('M145 317 C145 274 184 199 211 197 Q190 219 172 263 Q156 310 145 317Z',paint('gloss'))}
    </g>`).join('')}`;
}
function wheals() {
  return `<defs>
    ${radial('wheal',['#ffd5cc','#ff8791','#ff446b','#e52a53'],'cx=".38" cy=".25" r=".84"')}
    ${radial('wheal2',['#ffd6ca','#ff9699','#fb4c76'],'cx=".42" cy=".29" r=".7"')}
  </defs>
  <g transform="rotate(-12 240 258)">
    ${curve('M148 231 C145 206 166 194 185 192 C207 190 212 163 243 163 C278 162 292 185 282 209 C272 235 254 232 246 260 C239 292 214 290 188 270 C171 257 151 255 148 231Z',paint('wheal2'))}
    ${curve('M165 226 C165 205 186 210 211 195 C231 181 246 169 261 185 Q233 186 219 208 Q213 221 193 217 Q179 216 165 226Z',paint('gloss'))}
    ${curve('M238 316 C232 293 253 274 262 255 C273 231 303 238 315 257 C324 273 331 280 344 297 C362 333 334 359 300 352 C270 347 244 340 238 316Z',paint('wheal'))}
    <circle cx="323" cy="212" r="18" fill="url(#wheal)"/>
    <circle cx="154" cy="296" r="17" fill="url(#wheal)"/>
    <ellipse cx="199" cy="340" rx="27" ry="20" transform="rotate(42 199 340)" fill="url(#wheal)"/>
  </g>`;
}
function bowl() {
  return `<defs>
    ${radial('dish',['#fff0a0','#ffda64','#ff9c1a','#ff6907'],'cx=".17" cy=".05" r="1"')}
    ${gradient('lip',['#ffe99a','#fff9d5','#ffdb73'])}
    ${gradient('inside',['#ffbc32','#ff7300'])}
    ${radial('puree',['#fffff3','#ffe5bc','#ffb965','#ed8934'],'cx=".4" cy=".18" r=".88"')}
    ${radial('spoon',['#b2dc62','#6bb235','#386f12'],'cx=".58" cy=".08" r=".72"')}
  </defs>
  ${curve('M119 263 C119 331 165 388 233 388 C301 388 347 331 347 263Z',paint('dish'))}
  <ellipse cx="233" cy="263" rx="114" ry="39" fill="url(#lip)"/>
  <ellipse cx="233" cy="262" rx="102" ry="32" fill="url(#inside)"/>
  ${curve('M145 280 C145 251 171 228 226 226 C282 221 319 251 326 276 Q292 294 233 294 Q176 294 145 280Z',paint('puree'))}
  ${curve('M181 248 C179 234 201 216 225 216 Q274 212 281 235 Q276 258 239 261 Q192 266 181 248Z',paint('puree'))}
  ${curve('M206 220 C210 206 230 193 247 202 Q252 205 245 208 Q244 212 253 214 Q270 219 259 227 Q224 242 206 220Z',paint('puree'))}
  ${curve('M235 286 Q244 272 269 263 C306 248 304 181 344 165 Q364 156 373 173 Q383 197 343 222 Q300 251 289 288 L276 291 Q263 275 235 286Z',paint('spoon'))}
  ${curve('M295 238 Q329 159 358 167 Q330 173 295 238Z',paint('gloss'))}
  ${curve('M224 294 Q253 265 280 291 Q253 295 224 294Z',paint('puree'))}`;
}

function svg(theme, fullBleed, maskable) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    ${radial('tile',theme.background,'cx=".45" cy=".18" r=".91"')}
    ${gradient('ring',[[theme.ring[0],0],[theme.ring[1],.22],[theme.ring[2],.46],[theme.ring[3],1]],'x1=".95" y1="0" x2=".35" y2=".96"')}
    ${gradient('tail',[[theme.ring[2],0,.04],[theme.steps[1],1,.45]])}
    ${gradient('plus',theme.plus)}
    ${gradient('step',theme.steps,'x1=".12" y1="0" x2=".92" y2=".87"')}
    ${gradient('rim',[['#fff',0,.6],['#fff',.5,0]],'x1="0" y1="0" x2=".25" y2="1"')}
    ${gradient('gloss',[['#fff',0,.7],['#fff',1,0]])}
    <filter id="shadow" x="-.3" y="-.3" width="1.6" height="1.6">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="${theme.ring[3]}" flood-opacity=".16"/>
    </filter>
  </defs>
  <rect width="512" height="512" rx="${fullBleed?0:512*2/7}" fill="url(#tile)"/>
  <g transform="${maskable?'translate(256 256) scale(.84) translate(-256 -256)':'scale(1)'}">
    ${frame()}
    <g id="symbol" filter="url(#shadow)">${theme.symbol()}</g>
  </g>
</svg>`;
}

// Only the operating system applies corners to the Apple and Android maskable tiles.
const formats = [['192',192,false,false],['512',512,false,false],['180',180,true,false],['maskable-512',512,true,true]];
async function build(){
  const {chromium} = require('playwright');
  const browser=await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
  try {
    const page=await browser.newPage();
    const root=path.resolve(__dirname,'../..');
    const apps=process.argv.slice(2);
    for(const app of apps.length?apps:Object.keys(themes)){
      assert(Object.hasOwn(themes,app),app);
      const dir=path.join(root,app,'assets');
      assert(fs.existsSync(path.join(root,app,'manifest.webmanifest')), app);
      fs.mkdirSync(dir,{recursive:true});
      for(const [file,size,bleed,maskable] of formats){
        const source=svg(themes[app],bleed,maskable);
        const png=await page.evaluate(async ({source,size})=>{
          const img=new Image();
          img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source);
          await img.decode();
          const canvas=document.createElement('canvas');
          canvas.width=canvas.height=size;
          const ctx=canvas.getContext('2d');
          ctx.drawImage(img,0,0,size,size);
          return canvas.toDataURL('image/png').split(',')[1];
        },{source,size});
        fs.writeFileSync(path.join(dir,'family-'+file+'.png'), Buffer.from(png,'base64'));
      }
      console.log(app);
    }
  } finally {await browser.close();}
}
if(require.main===module) build().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={themes,svg,formats};
