const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
  fs.mkdirSync('.review/browser',{recursive:true});
  const browser=await chromium.launch();
  const base=process.env.INVITATION_URL || 'http://127.0.0.1:4173';
  for(const width of [390,1440]){
    const page=await browser.newPage({hasTouch:width===390,viewport:{width,height:width===390?844:1000}});
    page.on('pageerror', e=>console.log('Page error',e.message));
    await page.goto(base);
    const art=page.frameLocator('iframe');
    const tap=art.getByText('Tap to reveal',{exact:true});
    await tap.waitFor({timeout:20000});
    await page.screenshot({path:'.review/browser/cover-'+width+'.png'});
    await tap.click();
    await page.waitForURL('**/page-2/');
    await page.waitForFunction(()=>document.querySelector('#theme').currentTime>1);
    const greeting = art.locator('#LBsBW8HP75MVzL8P');
    await greeting.waitFor({state:'attached'});
    const curtain = art.locator('#LBylVBWRSr1XSTyQ');
    await curtain.waitFor({state:'attached'});
    const drop = await curtain.evaluate(el => {
      const motion = el.getAnimations().find(a => a.animationName === 'gold-curtain-drop');
      if (!motion) throw Error('Missing curtain drop');
      motion.pause();
      const bounds = time => {
        motion.currentTime = time;
        const {x,y} = el.getBoundingClientRect();
        return {x,y};
      };
      const positions = [0,900,1800].map(bounds);
      motion.finish();
      return positions;
    });
    assert(drop[0].y < drop[1].y && drop[1].y < drop[2].y, 'Curtain drops downward');
    assert(drop.every(p => Math.abs(p.x-drop[0].x)<1), 'Curtain stays horizontally aligned');
    await page.waitForTimeout(2200);
    await page.screenshot({path:'.review/browser/greeting-'+width+'.png'});
    for(const [id,name] of [['LByW9gfj4fYX3ZCv','photo'],['LB4XwQzjsJcC1GgZ','wedding'],['LBZcqdC3wXV79Gq0','reception'],['LBHS8T5bTLKYYtPx','portrait']]){
      await art.locator('#'+id).scrollIntoViewIfNeeded();
      await page.waitForTimeout(1400);
      await page.screenshot({path:'.review/browser/'+name+'-'+width+'.png'});
    }
    for(const [name,key] of [['Mangalya Heritage Venue','2wJUNz9GS64gnXf59'],['Aakash Family Club','mmfGWS4YfMHiQ9m18']]){
      const label = art.getByText(name,{exact:true}).first();
      await label.scrollIntoViewIfNeeded();
      const link = art.getByRole('link',{name:name+' — open in Google Maps',exact:true});
      await link.waitFor();
      const box = await label.boundingBox();
      const x = box.x + box.width/2, y = box.y + box.height/2;
      const destination = 'https://maps.app.goo.gl/'+key;
      await page.context().route(destination, route=>route.fulfill({body:'Maps destination verified'}));
      const opened = page.waitForEvent('popup',{timeout:8000});
      if(width===390) await page.touchscreen.tap(x,y);
      else await page.mouse.click(x,y);
      const maps = await opened;
      await maps.waitForURL(destination);
      await maps.close();
    }
    assert.equal(await page.locator('#theme').evaluate(a=>a.paused),false);
    await page.close();
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
