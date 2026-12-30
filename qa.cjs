// Pruebas y capturas offline. Requiere Playwright y Chrome solo durante la revisión.
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const local=name=>'https://portfolio.test/'+name;
const directory=path.resolve(__dirname,'capturas');
fs.mkdirSync(directory,{recursive:true});
const focused=process.argv.includes('--fast');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const errors=new Set();
  try {
    const pages=fs.readdirSync(path.join(__dirname,'site')).filter(x=>x.endsWith('.html'));
    const sizes=focused?[1440,390,820]:[1440,390,820,320,720,768,1024,1280];
    for (const width of sizes) {
      const height=({1440:900,390:844,820:1180,320:640,720:960,768:1024,1024:768,1280:720})[width];
      const p=await browser.newPage({viewport:{width,height}, reducedMotion:'reduce'});
      p.on('console',m=>{if(m.type()==='error') errors.add(m.text())});
      p.on('pageerror',e=>errors.add(e.message));
      p.on('requestfailed',r=>errors.add(r.url()));
      const csp=fs.readFileSync(path.join(__dirname,"site/_headers"),"utf8").match(/Content-Security-Policy: (.*)/)[1];
      await p.route("**/*",async route=>{
        const u=new URL(route.request().url());
        const file=path.resolve(__dirname,"site",u.pathname.slice(1));
        if(u.origin!=="https://portfolio.test" || !file.startsWith(path.resolve(__dirname,"site")+path.sep) || !fs.existsSync(file)) return route.abort();
        await route.fulfill({path:file, headers:{"Content-Security-Policy":csp}});
      });
      for(const file of focused?['index.html','about.html','homelab-infrastructure.html']:pages){
        await p.goto(local(file));
        await p.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))});
        const result=await p.evaluate(()=>({
          title:document.title,
          extra:document.documentElement.scrollWidth-innerWidth,
          h1:document.querySelectorAll('h1').length,
          font:document.fonts.check('600 40px "DM Sans"'),
          links:[...document.links].filter(a=>!a.innerText.trim()&&!a.getAttribute('aria-label')&&!a.querySelector('img[alt]')).length
        }));
        if(result.extra||result.h1!==1||!result.font||result.links)errors.add(JSON.stringify([width,file,result]));
        if(width===1440 || width===390 || (width===820 && file==='index.html')){
          const name=(width===1440?'escritorio':width===390?'movil':'tablet')+'-'+file.replace('.html','');
          if(!focused && width!==820)await p.screenshot({path:path.join(directory,name+'.jpg'),quality:90,fullPage:true});
          if(file==='index.html'||focused)await p.screenshot({path:path.join(directory,name+'-vista.jpg'),quality:92});
        }
        if(!focused && file==='index.html'){
          if(width<=720){
            await p.click('.menu-toggle');
            assert(await p.isVisible('#menu'));
            await p.keyboard.press('Escape');
            assert(!await p.isVisible('#menu'));
            await p.click('.menu-toggle');
          }
          await p.click('#menu a[href$="#proyectos"]');
          assert(p.url().endsWith('#proyectos'));
          assert.equal(await p.locator('.tile').count(),4);
          if(width===390||width===1440){
            await p.locator('.tile').first().click();
            for(let i=0;i<4;i++){
              const file=path.basename(new URL(p.url()).pathname);
              assert(pages.includes(file));
              await p.click('.case-next');
            }
            assert(p.url().endsWith('homelab-infrastructure.html'));
            await p.click('.case-nav a');
            assert(p.url().endsWith('#proyectos'));
            await p.goto(local('index.html'));
            const [dl]=await Promise.all([p.waitForEvent('download',{timeout:4000}),p.click('a[download]')]);
            assert.equal(dl.suggestedFilename(),'CV_Miguel_Romero_2026.pdf');
            for(const f of pages.filter(x=>!['about.html','404.html','proyecto.html','index.html'].includes(x))){
              await p.goto(local('proyecto.html')+'?p='+f.slice(0,-5),{waitUntil:'commit'});
              await p.waitForURL(local(f),{timeout:5000});
            }
          }
        }
      }
      console.log(width,'x',height,Array.from(errors));
      await p.close();
    }
    if(errors.size)process.exitCode=1;
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
