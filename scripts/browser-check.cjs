const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.INVITATION_URL || 'http://127.0.0.1:4173';
(async () => {
  const browser = await chromium.launch();
  fs.mkdirSync('.review/browser', {recursive:true});
  for (const width of [390,1440]) {
    const context = await browser.newContext({viewport:{width,height:width===390?844:1000}});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('response', r => {if(r.status()>=400) errors.push(r.status()+' '+r.url())});
    await context.route('**/*', route => {
      if(new URL(route.request().url()).origin === origin) return route.continue();
      errors.push(route.request().url());
      return route.abort();
    });
    await page.goto(origin);
    await page.waitForTimeout(450);
    await page.screenshot({path:'.review/browser/seal-'+width+'.png'});
    await page.waitForTimeout(2200);
    await page.getByRole('link',{name:'Tap to reveal'}).click();
    await page.waitForURL('**/page-2/');
    await page.waitForFunction(()=>document.querySelector('#theme').currentTime>0);
    await page.evaluate(()=>document.fonts.ready);
    for(const [selector,name] of [['.greeting','opening'],['.couple','names'],['.event','ceremony'],['.reception','reception'],['footer','closing']]) {
      await page.locator(selector).first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(1800);
      await page.screenshot({path:'.review/browser/'+name+'-'+width+'.png'});
    }
    for(const [name,url] of [['Mangalya Heritage Venue','2wJUNz9GS64gnXf59'],['Aakash Family Club','mmfGWS4YfMHiQ9m18']])
      assert.equal(await page.getByRole('link',{name,exact:true}).getAttribute('href'),'https://maps.app.goo.gl/'+url);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && [...document.images].every(i=>i.complete&&i.naturalWidth)));
    await page.reload();
    assert(await page.locator('main').isVisible());
    assert.deepEqual(errors,[]);
    await context.close();
  }
  await browser.close();
})().catch(err=>{console.error(err);process.exit(1)});
