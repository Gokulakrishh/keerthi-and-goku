const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
  fs.mkdirSync('.review/browser',{recursive:true});
  const browser=await chromium.launch();
  const base=process.env.INVITATION_URL || 'http://127.0.0.1:4173';
  for(const width of [390,1440]){
    const page=await browser.newPage({viewport:{width,height:width===390?844:1000}});
    page.on('pageerror', e=>console.log('Page error',e.message));
    await page.goto(base);
    const art=page.frameLocator('iframe');
    const tap=art.getByText('Tap to reveal',{exact:true});
    await tap.waitFor({timeout:20000});
    await page.screenshot({path:'.review/browser/cover-'+width+'.png'});
    await tap.click();
    await page.waitForURL('**/page-2/');
    await page.waitForFunction(()=>document.querySelector('#theme').currentTime>1);
    for(const [id,name] of [['LByW9gfj4fYX3ZCv','photo'],['LB4XwQzjsJcC1GgZ','wedding'],['LBZcqdC3wXV79Gq0','reception'],['LBHS8T5bTLKYYtPx','portrait']]){
      await art.locator('#'+id).scrollIntoViewIfNeeded();
      await page.waitForTimeout(1400);
      await page.screenshot({path:'.review/browser/'+name+'-'+width+'.png'});
    }
    for(const [name,key] of [['Mangalya Heritage Venue','2wJUNz9GS64gnXf59'],['Aakash Family Club','mmfGWS4YfMHiQ9m18']]){
      await art.getByText(name,{exact:true}).first().scrollIntoViewIfNeeded();
      assert(await art.locator('a[href="https://maps.app.goo.gl/'+key+'"]').count());
    }
    assert.equal(await page.locator('#theme').evaluate(a=>a.paused),false);
    await page.close();
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
