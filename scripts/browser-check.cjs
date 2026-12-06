const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
 fs.mkdirSync('.review/browser', {recursive:true});
 const browser = await chromium.launch({headless:true});
 const reports=[];
 for (const viewport of [{width:390,height:844},{width:1440,height:1000}]) {
  const context = await browser.newContext({viewport,deviceScaleFactor:1});
  const missing=[],exceptions=[],requests=[];
  context.on('page', opened=>opened.on('pageerror',e=>exceptions.push(String(e))));
  context.on('request', r=>requests.push(r.url()));
  context.on('response', r=>{if(r.status()>=400 && r.url().includes('/_assets/')) missing.push({url:r.url(),status:r.status()});});
  let page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle',timeout:90000});
  await page.waitForTimeout(6000);
  await page.screenshot({path:`.review/browser/envelope-${viewport.width}.png`,fullPage:true});
  const before=await page.locator('body').innerText();
  const links=await page.locator('a').evaluateAll(as=>as.map(a=>({text:a.textContent,url:a.href})));
  console.log('ENVELOPE',viewport.width,JSON.stringify({text:before.slice(0,1200),links,missing,exceptions}));
  fs.writeFileSync(`.review/browser/envelope-${viewport.width}.html`,await page.content());
  fs.writeFileSync('.review/browser/initial.json',JSON.stringify({missing,exceptions,requests},null,2));
  const entrance=page.getByText('Tap to reveal',{exact:true});
  await entrance.waitFor({state:'visible',timeout:30000});
  await entrance.click();
  await page.waitForURL(/\/page-2\/?$/,{timeout:30000});
  await page.waitForTimeout(5000);
  await page.screenshot({path:`.review/browser/invitation-${viewport.width}.png`,fullPage:true});
  // Canva uses a nested scroll area, so scroll each section into view directly.
  const sections=page.locator('section');
  for(let i=0;i<await sections.count();i++) {
   await sections.nth(i).scrollIntoViewIfNeeded();
   await page.waitForTimeout(1000);
  }
  for (const [label,text] of [['wedding','Mangalya Heritage Venue'],['reception','Aakash Family Club']]) {
   await page.getByText(text,{exact:true}).scrollIntoViewIfNeeded();
   await page.waitForTimeout(1500);
   await page.screenshot({path:`.review/browser/${label}-${viewport.width}.png`,fullPage:true});
  }
  const after=await page.locator('body').innerText();
  const geometry=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight}));
  const imageHealth=await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>i.offsetWidth>0&&!i.complete||i.offsetWidth>0&&i.complete&&i.naturalWidth===0).map(i=>i.src));
  const maps=await page.locator('a[href*="maps.app.goo.gl"]').evaluateAll(as=>as.map(a=>a.href));
  reports.push({viewport,geometry,text:after,missing,exceptions,imageHealth,maps,externalOrigins:[...new Set(requests.filter(u=>/^https?:/.test(u)).map(u=>new URL(u).origin))]});
  fs.writeFileSync('.review/browser/report.json',JSON.stringify(reports,null,2));
  assert.equal(maps.length,2,'Both map links preserved');
  assert.match(after,/Mangalya Heritage Venue/i,'Wedding details render');
  assert.match(after,/Aakash Family Club/i,'Reception details render');
  assert.match(after,/March 11, 2027/,'Wedding date preserved');
  assert.match(after,/March 20, 2027/,'Reception date preserved');
  assert.equal(geometry.scrollWidth<=geometry.width+2,true,'No horizontal overflow');
  assert.equal(imageHealth.length,0,'Images load');
  assert.equal(missing.length,0,'Runtime assets load');
  assert.equal(exceptions.length,0,'No JavaScript exceptions');
  assert.equal(requests.some(u=>u.includes('owl-4pf52t.my.canva.site')),false,'No dependency on original Canva hostname');
  await context.close();
 }
 await browser.close();
 console.log('PASS: original envelope navigation and complete invitation at phone and desktop sizes.');
})().catch(error=>{console.error(error);process.exit(1)});
