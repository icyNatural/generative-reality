// Optional integration test. Set PLAYWRIGHT_MODULE to an installed Playwright entry point.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';
const entry=process.env.PLAYWRIGHT_MODULE;
if(!entry)throw new Error('Set PLAYWRIGHT_MODULE to an installed playwright/index.mjs. No browser dependency is required by the app.');
const {chromium}=await import(pathToFileURL(entry).href);
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const page=await browser.newPage({viewport:{width:1440,height:1100}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try {
  await page.goto(process.env.TEST_URL || 'http://127.0.0.1:4173');
  await page.evaluate(()=>localStorage.clear());await page.reload();
  await page.locator('#field svg').waitFor();
  assert.match(await page.locator('#readout').innerText(),/REACHABLE LOCATIONS/);
  assert.equal(await page.locator('.graph-edge').count(),5);
  await page.locator('#guide-next').click();await page.locator('#guide-next').click();
  assert.match(await page.locator('#event-detail').innerText(),/learns construction/);
  for(let i=0;i<3;i++)await page.locator('#guide-next').click();
  assert.equal(await page.locator('#event-type').innerText(),'DISCOVERY');
  assert.equal(await page.locator('.graph-edge').count(),5);
  await page.locator('#guide-next').click();await page.locator('#guide-next').click();
  assert.equal(await page.locator('#event-type').innerText(),'CREATION');
  assert.equal(await page.locator('.graph-edge').count(),6);
  assert.equal(await page.locator('.graph-edge.created').count(),1);
  await page.locator('#agent-select').selectOption('B');
  await page.getByRole('button',{name:'Move to Ridge'}).click();
  assert.equal(await page.locator('#agent-location').innerText(),'Ridge');
  await page.locator('[data-view="agent"]').click();
  assert.equal(await page.locator('.graph-edge.unseen').count(),0);
  await page.locator('[data-view="observer"]').click();
  await mkdir(new URL('../artifacts/',import.meta.url),{recursive:true});
  await page.screenshot({path:new URL('../artifacts/experiment-desktop.png',import.meta.url).pathname.replace(/^\/([A-Z]:)/,'$1'),fullPage:true});
  const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise;
  const downloadPath=await download.path();
  await page.locator('#reset').click();assert.equal(await page.locator('.graph-edge').count(),5);
  await page.locator('#import').setInputFiles(downloadPath);await page.waitForFunction(()=>document.querySelectorAll('.graph-edge').length===6);
  await page.reload();assert.equal(await page.locator('.graph-edge').count(),6);
  await page.locator('#remove-bridge').click();assert.equal(await page.locator('.graph-edge').count(),5);
  await page.locator('[data-tab="history"]').click();await page.locator('#history-start').click();
  assert.match(await page.locator('#history-snapshot').innerText(),/A @ Habitat/);
  await page.locator('#history-live').click();assert.match(await page.locator('#history-snapshot').innerText(),/bridge absent/);
  await page.locator('[data-tab="atlas"]').click();await page.locator('[data-lens="9"]').click();assert.match(await page.locator('#atlas-detail').innerText(),/Recursion/);
  await page.locator('[data-tab="research"]').click();await page.locator('[data-filter="Rejected"]').click();assert.equal(await page.locator('.claim').count(),1);
  await page.locator('[data-tab="paper"]').click();await page.waitForFunction(()=>document.querySelector('#paper-content').innerText.includes('Abstract'));
  await page.locator('#presentation-open').click();await page.locator('#slide-next').click();assert.match(await page.locator('#slide-number').innerText(),/2 \/ 7/);await page.keyboard.press('Escape');
  await page.locator('[data-tab="experiment"]').click();await page.locator('#materials').fill('0');await page.locator('#reset').click();
  assert.match(await page.locator('#guide-text').innerText(),/Position|position/); // First available step remains movement.
  for(let i=0;i<6;i++){if(await page.locator('#guide-next').isEnabled())await page.locator('#guide-next').click();}
  assert.equal(await page.locator('button[data-kind="create"]').count(),0);
  await page.setViewportSize({width:390,height:844});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);assert.equal(overflow,false);
  await page.screenshot({path:new URL('../artifacts/experiment-mobile.png',import.meta.url).pathname.replace(/^\/([A-Z]:)/,'$1'),fullPage:true});
  assert.deepEqual(errors,[]);
  console.log('Browser integration passed: movement, learning, discovery, creation, second agent, perception, export/import, reload persistence, contraction, history, atlas, ledger, paper, presentation, constrained condition, mobile layout. No page errors.');
} finally {await browser.close();}