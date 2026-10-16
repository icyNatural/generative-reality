import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {mkdir,writeFile} from 'node:fs/promises';
const entry=process.env.PLAYWRIGHT_MODULE||'C:/Users/justc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const {chromium}=await import(pathToFileURL(entry).href);
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const base=process.env.TEST_URL||'http://127.0.0.1:4190/';
const artifacts=fileURLToPath(new URL('../artifacts/',import.meta.url));await mkdir(artifacts,{recursive:true});
const errors=[],report=[];
const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(base);await page.evaluate(()=>localStorage.clear());await page.reload();
 assert.equal(await page.locator('.chapter').count(),14);assert.equal(await page.locator('[data-lens]').count(),10);
 await page.screenshot({path:artifacts+'/desktop-opening.png'});
 for(const id of await page.locator('.chapter').evaluateAll(els=>els.map(e=>e.id))){await page.goto(base+'#'+id);await page.waitForTimeout(80);assert.equal(await page.locator('#'+id).isVisible(),true);}
 await page.goto(base+'#agency');await page.locator('#agency [data-transform="create"]').click();assert.match(await page.locator('#agency .explanation').innerText(),/material connection/);
 await page.goto(base+'#perception');await page.locator('.reveal-route').click();assert.equal(await page.locator('.reveal-route').getAttribute('aria-pressed'),'true');
 await page.goto(base+'#affordances');await page.locator('#affordances .reach-input').fill('25');assert.match(await page.locator('#affordances .explanation').innerText(),/^Reachable/);
 await page.goto(base+'#history');await page.locator('[data-history="3"]').click();assert.match(await page.locator('#history .explanation').innerText(),/exclusion/);
 await page.goto(base+'#emergence');await page.locator('.organize').click();assert.equal(await page.locator('.emergence-grid').getAttribute('class'),'emergence-grid organized');
 await page.goto(base+'#generativity');await page.locator('[data-recipe="2"]').click();assert.equal(await page.locator('.recipe .result').first().innerText(),'Institution');
 await page.goto(base+'#collective');await page.locator('.access-toggle').click();assert.match(await page.locator('#collective .explanation').innerText(),/permission is withdrawn/);
 await page.goto(base+'#cases');for(let i=0;i<3;i++){await page.locator(`[data-case="${i}"]`).click();assert.ok((await page.locator('.case-content').innerText()).length>500);}
 await page.goto(base+'#atlas');for(let i=0;i<10;i++){await page.locator(`[data-lens="${i}"]`).click();assert.ok((await page.locator('.lens-detail').innerText()).length>100);}
 await page.goto(base+'#companion');await page.locator('#research-filter').selectOption('Rejected');assert.equal(await page.locator('.claim').count(),1);await page.locator('#research-search').fill('gibson');assert.equal(await page.locator('.source-list details:not([hidden])').count(),1);await page.locator('#research-search').fill('');await page.locator('#research-filter').selectOption('All statuses');await page.locator('#paper summary').click();await page.waitForFunction(()=>document.querySelector('#paper-content').textContent.includes('Abstract'));
 await page.goto(base+'#source-extended');assert.equal(await page.locator('#source-extended').getAttribute('open'),'');
 await page.goto(base+'#agency');await page.locator('#present').click();assert.equal(await page.locator('.chapter:visible').count(),1);await page.keyboard.press('ArrowRight');assert.equal(await page.locator('.chapter:visible').getAttribute('id'),'perception');await page.locator('#present').click();
 await page.locator('#menu').click();await page.locator('#chapter-links a[href="#history"]').click();await page.waitForTimeout(100);assert.equal(await page.locator('#contents').isVisible(),false);
 await page.goto(base+'#invention');await page.reload();assert.equal(new URL(page.url()).hash,'#invention');
 report.push('Desktop: 14 chapters, 10 atlas lenses, 3 cases, all demonstrations, research search/filter, paper, source deep links, menu, keyboard presentation, reload verified.');
 for(const width of [360,390,412,440]){
  const mobile=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(base);
  for(const id of ['opening','agency','affordances','history','atlas','cases','companion']){await mobile.goto(base+'#'+id);assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${width} ${id}`);}
  await mobile.goto(base+'#opening');await mobile.screenshot({path:artifacts+`/mobile-${width}.png`});
  await mobile.goto(base+'#agency');await mobile.locator('#agency [data-transform="create"]').tap();await mobile.locator('#present').tap();await mobile.waitForTimeout(350);await mobile.evaluate(()=>{const el=document.querySelector('#agency h2');el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,changedTouches:[new Touch({identifier:1,target:el,clientX:300,clientY:300})]}));el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,changedTouches:[new Touch({identifier:1,target:el,clientX:80,clientY:305})]}));});assert.equal(await mobile.locator('.chapter:visible').getAttribute('id'),'perception');await mobile.locator('#present').tap();
  await mobile.emulateMedia({reducedMotion:'reduce'});assert.equal(await mobile.locator('.orbital').first().evaluate(el=>getComputedStyle(el).animationName),'none');
  report.push(`Mobile ${width}×844: no horizontal overflow, touch interaction, swipe presentation and reduced motion verified.`);await mobile.close();
 }
 const response=await page.request.get(base+'legacy/index.html');assert.equal(response.status(),200);
 assert.deepEqual(errors,[]);report.push('No browser JavaScript errors. Preserved legacy route returns 200.');
 await writeFile(artifacts+'/browser-report.txt',`URL: ${base}\n${report.join('\n')}\n`);console.log(report.join('\n'));
}finally{await browser.close();}
