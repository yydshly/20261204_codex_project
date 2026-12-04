const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const pairs = JSON.parse(fs.readFileSync(path.join(__dirname,'art-pairs.json'),'utf8'));
const data = JSON.parse(fs.readFileSync(path.join(__dirname,'art-timeline-data.json'),'utf8'));
const civilizationGuide = JSON.parse(fs.readFileSync(path.join(__dirname,'civilization-guide.json'),'utf8'));
const transmissionPaths = JSON.parse(fs.readFileSync(path.join(__dirname,'transmission-paths.json'),'utf8'));
const lifeGuide = JSON.parse(fs.readFileSync(path.join(__dirname,'life-guide.json'),'utf8'));
const impactGuide = JSON.parse(fs.readFileSync(path.join(__dirname,'impact-guide.json'),'utf8'));
const classicGuide = JSON.parse(fs.readFileSync(path.join(__dirname,'classic-guide.json'),'utf8'));
const workById = new Map(data.records.map(work=>[work.id,work]));
const overseasIds = classicGuide.flatMap(group=>group.works.map(([id])=>id))
  .filter(id=>workById.get(id).areas.some(area=>area!=='中国'));
const assetDir = path.join(__dirname,'art-web-media','chronicle');
const illustrations = fs.readdirSync(assetDir).filter(name=>/^images.*\.json$/.test(name))
  .flatMap(name=>JSON.parse(fs.readFileSync(path.join(assetDir,name),'utf8').replace(/^\uFEFF/,'')));
const outputDir = process.env.ATLAS_OUTPUT_DIR || path.resolve(__dirname,'../outputs/01a22b99-171b-7593-beed-9abacb5ce336/art-atlas');
const pageFile = path.resolve(outputDir,'index.html');
const url = pathToFileURL(pageFile).href;
const servedUrl = process.env.ATLAS_PREVIEW_URL || 'http://127.0.0.1:52361/';
const pageMarkup = fs.readFileSync(pageFile);
const markup = pageMarkup.toString('utf8');
assert.equal(markup.includes('data:None'),false);
const imageCount = (markup.match(/<img\s/g) || []).length;
const errors = [];
const datesById = new Map(data.periods.map(period => [period.id, period.dates]));
const intersections = new Map();
for (const work of data.records) {
  const isNew = data.currentTrails.includes(work.newSection);
  for (const area of work.areas) {
    for (const form of work.forms) {
      const key = datesById.get(work.periodId) + '|' + area + ' · ' + form;
      const tally = intersections.get(key) || { prior: 0, total: 0, first: '' };
      tally.total++;
      if (!isNew) tally.prior++;
      else if (!tally.first) tally.first = '#' + work.id;
      intersections.set(key, tally);
    }
  }
}
const expectedCrossRows = [...intersections]
  .filter(([, tally]) => tally.first && tally.prior <= 2)
  .map(([key, tally]) => [key, tally.prior, tally.total, tally.first]).sort();

(async () => {
  const executablePath = process.env.ATLAS_BROWSER || (process.platform==='win32' ? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' : undefined);
  const browser = await chromium.launch({headless:true, executablePath});
  try {
    for (const width of [1440,850,736,320]) {
      const page = await browser.newPage({viewport:{width, height:width===1440?960:880}});
      page.on('pageerror', e=>errors.push(e.message));
      await page.goto(url);
      const visible = () => page.locator('.work:not([hidden])').count();
      assert.equal(await visible(),data.records.length);
      assert.equal(await page.locator('.chapter:not([hidden])').count(),data.periods.length);
      assert.equal(await page.locator('#pairs .pair').count(),pairs.length);
      assert.equal(await page.locator('.chapter-focus').count(),data.periods.length);
      assert.equal(await page.locator('#chapter-links a[aria-current]').count(),0);
      assert.equal(await page.locator('.mast a[href="#guides"]').count(),1);
      assert.equal(await page.locator('#classics .classic-group, #transmission .transmission-path, #civilizations .civilization-path').count(),0);
      assert.equal(await page.locator('#classics > template, #transmission > template, #civilizations > template').count(),3);
      const added = data.records.filter(row=>row.newSection);
      assert.equal(await page.locator('#additions li a').count(),added.length);
      const addedIds = await page.locator('#additions li a').evaluateAll(links=>links.map(link=>link.hash.slice(1)).sort());
      assert.deepEqual(addedIds,added.map(row=>row.id).sort());
      const years=await page.locator('.work').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.year)));
      assert.deepEqual(years,[...years].sort((a,b)=>a-b));
      if (width === 1440 || width === 850) {
        const wideDates = await page.locator('.chapter').first().evaluate(chapter=>{
          const when = chapter.querySelector('.when');
          const style = getComputedStyle(when);
          const ctx = document.createElement('canvas').getContext('2d');
          ctx.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ');
          chapter.style.contentVisibility = 'visible';
          const work = when.closest('.work');
          work.style.contentVisibility = 'visible';
          const available = when.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
          chapter.style.removeProperty('content-visibility');
          work.style.removeProperty('content-visibility');
          return [...document.querySelectorAll('.when')].map(date=>date.textContent).filter(date=>ctx.measureText(date).width > available);
        });
        assert.deepEqual(wideDates, [], 'Timeline date anchors fit on a single line');
      }
      const overflow = () => page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
      assert.equal(await overflow(),false);
      if(width!==320) await page.screenshot({path:path.join(__dirname,'chronicle-'+width+'.png')});
      await page.goto(url+'#classic-work-18');
      const classics = page.locator('#classics');
      const diamond = classics.locator('#classic-work-18');
      assert.ok(await diamond.evaluate(node=>node.closest('.classic-group').open && node.closest('#classics').open));
      assert.deepEqual(await classics.locator('.classic-group').evaluateAll(groups=>groups.map(group=>[
        group.id, [...group.querySelectorAll('.classic-source a[href^="#"]')].map(link=>link.hash.slice(1))
      ])),classicGuide.map(group=>['classics-'+group.id,group.works.map(([workId])=>workId)]));
      assert.ok(await diamond.locator('img').evaluate(async image=>{
        await image.decode();
        return Boolean(image.alt && image.naturalWidth);
      }));
      await diamond.locator('.classic-source a[href="#work-18"]').click();
      await page.locator('#work-18 .work-details[open] .sources a').first().waitFor();
      await page.locator('#work-18 .classic-backlinks a[href="#classic-work-18"]').click();
      assert.equal(new URL(page.url()).hash,'#classic-work-18');
      assert.equal(await overflow(),false);
      await page.goto(url+'#classics-shakespeare');
      const shakespeare = classics.locator('#classics-shakespeare');
      assert.ok(await shakespeare.evaluate(node=>node.open && node.closest('#classics').open));
      const folio = shakespeare.locator('#classic-work-ae98e473d829');
      assert.equal(await folio.locator('a[href*="bookreader-68"]').count(),1);
      const hamlet = shakespeare.locator('#classic-work-a71f8af5127d');
      await hamlet.locator('a[href="#work-a71f8af5127d"]').click();
      await page.locator('#work-a71f8af5127d .work-details[open] .sources a').first().waitFor();
      assert.equal(await overflow(),false);
      if (width === 320) {
        await page.goto(url+'?classicRegion=overseas#classics');
        const area = classics.locator('#classic-region');
        assert.equal(await area.inputValue(),'overseas');
        assert.equal(await classics.locator('#classic-result').textContent(),'显示 '+overseasIds.length+' 项');
        assert.deepEqual(await classics.locator('.classic-work:not([hidden])').evaluateAll(nodes=>nodes.map(node=>node.id.slice(8))),overseasIds);
        await area.selectOption('非洲');
        assert.ok(await classics.locator('.classic-work:not([hidden])').evaluateAll(nodes=>nodes.length && nodes.every(node=>node.dataset.areas.split('|').includes('非洲'))));
        await page.evaluate(()=>{location.hash='classic-work-18';});
        await diamond.waitFor();
        assert.equal(await area.inputValue(),'');
        assert.equal(await overflow(),false);
      }
      if(width===850){
        await page.goto(url+'#coverage');
        assert.ok(await page.locator('.coverage td').evaluateAll(cells=>cells.every(cell=>getComputedStyle(cell).whiteSpace==='nowrap')));
        assert.equal(await page.locator('#pairlist').evaluate(list=>getComputedStyle(list).gridTemplateColumns.trim().split(/\s+/).length),2);
        const direct = data.records.find(work=>work.title.startsWith('拉斯科洞穴壁画与向公众开放的复刻洞')).id;
        await page.goto(url+'#'+direct);
        const lascaux = page.locator('#'+direct);
        assert.match(await lascaux.locator('.when').textContent(),/^约距今2.1万年$/);
        assert.match(await lascaux.locator('.date-trail').textContent(),/1963.*1983/);
        assert.ok(await lascaux.evaluate(node=>node.querySelector('.when').getBoundingClientRect().bottom <= node.querySelector('h4').getBoundingClientRect().top));
        await page.goto(url+'#pair-humor');
        const pair = page.locator('#pair-humor');
        const ends = await pair.locator('a').evaluateAll(items=>items.map(item=>item.hash));
        await pair.locator('a').first().click();
        await page.locator(ends[0]+' .work-details[open] .compare a[href="'+ends[1]+'"]').click();
        await page.locator(ends[1]+' .work-details[open] .compare a[href="#pair-humor"]').click();
        assert.equal(new URL(page.url()).hash,'#pair-humor');
      }
      await page.goto(url+'#life-voice');
      const life = page.locator('#life');
      const voice = life.locator('#life-voice');
      assert.ok(await voice.evaluate(node=>node.open && node.closest('#life').open));
      assert.deepEqual(await life.locator('.life-lens').evaluateAll(sections=>sections.map(section=>[
        section.id, [...section.querySelectorAll('li a')].map(link=>link.hash.slice(1))
      ])),lifeGuide.map(lens=>['life-'+lens.id,lens.works.map(([workId])=>workId)]));
      const readingExample = voice.locator('li a').first();
      const exampleTarget = await readingExample.getAttribute('href');
      await readingExample.click();
      await page.locator(exampleTarget+' .work-details[open]').waitFor();
      await page.locator(exampleTarget+' .life-backlinks a[href="#life-voice"]').click();
      assert.ok(await voice.isVisible());
      assert.equal(await overflow(),false);
      await page.goto(url+'#impact-measure');
      const impact = page.locator('#impact');
      const measure = impact.locator('#impact-measure');
      assert.ok(await measure.evaluate(node=>node.open && node.closest('#impact').open));
      assert.deepEqual(await impact.locator('.impact-lens').evaluateAll(sections=>sections.map(section=>[
        section.id, [...section.querySelectorAll('li a')].map(link=>link.hash.slice(1))
      ])),impactGuide.map(lens=>['impact-'+lens.id,lens.works.map(([id])=>id)]));
      const archimedes = page.locator('#work-5973a52a20ad');
      await measure.locator('a[href="#work-5973a52a20ad"]').click();
      const details = archimedes.locator('.work-details[open]');
      await details.waitFor();
      assert.equal(await details.locator('.sources a').count(),2);
      await details.locator('.impact-backlinks a[href="#impact-measure"]').click();
      assert.equal(new URL(page.url()).hash,'#impact-measure');
      assert.equal(await overflow(),false);
      if (width === 736) {
        await page.goto(url+'#work-72a312f344c1');
        const haiti = page.locator('#work-72a312f344c1');
        const image = haiti.locator('.work-art img');
        assert.ok(await image.evaluate(async node=>{
          await node.decode();
          return node.naturalWidth > 0 && node.alt.includes('宪法');
        }));
        await haiti.locator('.art-open').click();
        const viewer = page.locator('#image-viewer[open]');
        await viewer.waitFor();
        assert.match(await viewer.locator('.image-viewer-caption').textContent(),/法国国家图书馆/);
        await viewer.getByRole('button',{name:'关闭'}).click();
        await viewer.waitFor({state:'hidden'});
      }
      await page.goto(url+'#transmission-wang-yi');
      const transmission = page.locator('#transmission');
      assert.equal(await transmission.locator('.transmission-path').count(),transmissionPaths.length);
      const wangYi = transmission.locator('#transmission-wang-yi');
      assert.ok(await wangYi.evaluate(node=>node.open && node.closest('#transmission').open));
      assert.deepEqual(await wangYi.locator('.transmission-stages li strong').allTextContents(),transmissionPaths[0].stages.map(step=>step[1]));
      assert.deepEqual(await wangYi.locator('.transmission-works a').allTextContents(),transmissionPaths[0].works);
      const firstTransmissionEntry = wangYi.locator('.transmission-works a').first();
      const transmissionTarget = await firstTransmissionEntry.getAttribute('href');
      await firstTransmissionEntry.click();
      const openedTransmissionRecord = page.locator(transmissionTarget+' .work-details[open]');
      await openedTransmissionRecord.waitFor();
      const routeLink = openedTransmissionRecord.locator('.transmission-backlinks a');
      assert.equal(await routeLink.getAttribute('href'),'#transmission-wang-yi');
      await routeLink.click();
      assert.ok(await wangYi.isVisible());
      assert.equal(await overflow(),false);
      await page.goto(url+'#transmission-changhen-genji');
      const changhen = transmission.locator('#transmission-changhen-genji');
      const changhenLinks = changhen.locator('.transmission-works a');
      assert.ok(await changhen.evaluate(node=>node.open && node.closest('#transmission').open));
      assert.deepEqual(await changhenLinks.allTextContents(),transmissionPaths.find(path=>path.id==='changhen-genji').works);
      const newWork = page.locator(await changhenLinks.first().getAttribute('href'));
      await changhenLinks.first().click();
      await newWork.locator('.work-details[open]').waitFor();
      assert.ok(await newWork.locator('.work-art img').evaluate(async image=>{
        await image.decode();
        return Boolean(image.alt && image.naturalWidth);
      }));
      await newWork.locator('.transmission-backlinks a[href="#transmission-changhen-genji"]').click();
      assert.ok(await changhen.isVisible());
      await page.goto(url+'#civilizations');
      const civilizationIndex = page.locator('#civilizations');
      assert.ok(await civilizationIndex.evaluate(node=>node.open));
      assert.equal(await civilizationIndex.locator('.civilization-region').count(),Object.keys(civilizationGuide).length);
      const expectedPaths = Object.values(civilizationGuide).flatMap(region=>Object.entries(region));
      const civilizationPaths = civilizationIndex.locator('.civilization-path');
      assert.deepEqual(await civilizationPaths.evaluateAll(paths=>paths.map(path=>[
        path.querySelector('summary').firstChild.textContent.trim(),
        [...path.querySelectorAll('li a')].map(link=>link.hash.slice(1))
      ])),expectedPaths.map(([label, terms])=>[
        label, data.records.filter(row=>terms.some(term=>row.title.includes(term)||row.region.includes(term))).map(row=>row.id)
      ]));
      assert.ok(await civilizationPaths.evaluateAll(paths=>paths.every(path=>
        [...path.querySelectorAll('li a')].every(link=>{
          const work = document.getElementById(link.hash.slice(1));
          return work?.querySelector('.civilization-backlinks a[href="#'+path.id+'"]');
        })
      )));
      await civilizationIndex.getByText('东亚与蒙古高原',{exact:true}).click();
      const ryukyuPath = civilizationPaths.filter({hasText:'琉球、阿伊努、台湾原住民及地方舞台'});
      await ryukyuPath.locator('summary').click();
      const ryukyuEntry = ryukyuPath.getByRole('link',{name:/玉城朝薰/});
      const ryukyuTarget = await ryukyuEntry.getAttribute('href');
      await ryukyuEntry.click();
      await page.locator(ryukyuTarget+' .work-details[open]').waitFor();
      assert.equal(await overflow(),false);
      const ryukyuId = await ryukyuPath.getAttribute('id');
      const bunongId = data.records.find(row=>row.newSection==='tangent-civil' && row.title.includes('布农')).id;
      await page.goto(url+'#'+bunongId);
      await page.locator('#'+bunongId+' .work-details[open] .civilization-backlinks a[href="#'+ryukyuId+'"]').click();
      assert.equal(new URL(page.url()).hash,'#'+ryukyuId);
      assert.ok(await ryukyuPath.evaluate(path=>path.open && path.closest('.civilization-region').open && path.closest('#civilizations').open));
      await page.goto(url+'#additions');
      assert.ok(await page.locator('#additions').evaluate(node=>node.open));
      await page.locator('.add-group summary').first().click();
      const firstAdded = page.locator('.add-group[open] li a').first();
      const firstAddedId = await firstAdded.getAttribute('href');
      await firstAdded.click();
      await page.waitForFunction(id=>document.querySelector(id+' details').open,firstAddedId);
      assert.equal(await overflow(),false);
      for (const section of data.readerTrails) {
        const chain = added.filter(row=>row.newSection===section);
        if (!chain.length) continue;
        await page.goto(url+'#trail-'+section);
        const sectionBox = page.locator('#trail-'+section);
        assert.ok(await sectionBox.evaluate(node=>node.open));
        const ids = await sectionBox.locator('ul a').evaluateAll(links=>links.map(link=>link.hash.slice(1)));
        assert.deepEqual(ids,chain.map(row=>row.id));
        await sectionBox.locator('ul a').first().click();
        const firstWork = page.locator('#'+chain[0].id);
        assert.equal(await firstWork.locator('.sources a').first().getAttribute('href'),chain[0].url);
        assert.match(await firstWork.locator('dt').filter({hasText:'证据范围'}).innerText(),/证据/);
        if (chain.length===1) continue;
        const nextInTrail = firstWork.locator('.trail-nav a').filter({hasText:'接着读'});
        assert.equal(await nextInTrail.getAttribute('href'),'#'+chain[1].id);
        await nextInTrail.click();
        await page.locator('#'+chain[1].id+' .work-details[open]').waitFor();
        const trailDirectory = page.locator('#'+chain[1].id+' .trail-nav a[href="#trail-'+section+'"]');
        await trailDirectory.click();
        assert.ok(await sectionBox.evaluate(node=>node.open));
        assert.equal(await visible(),data.records.length);
      }
      if (width>820) await page.locator('#chapter-links a[href="#era-schools"]').click();
      else await page.selectOption('#jump-period','era-schools');
      await page.waitForFunction(()=>document.querySelector('#chapter-links a[aria-current="true"]').hash==='#era-schools');
      assert.equal(await visible(),data.records.length);
      const geo=await page.locator('#era-schools .work').first().evaluate(el=>el.getBoundingClientRect().top);
      assert.ok(geo>0 && geo<600);
      if(width===1440) await page.screenshot({path:path.join(__dirname,'chronicle-chapter.png')});
      await page.goto(url+'#coverage');
      assert.ok(await page.locator('#coverage').evaluate(el=>el.open));
      const coverage = page.locator('.coverage-tables table');
      assert.equal(await coverage.count(),3);
      const number = text=>Number(text.replace(/[^0-9]/g,''));
      const earlierDates = await coverage.nth(0).locator('tbody tr td:nth-child(2)').allTextContents();
      const dates = await coverage.nth(0).locator('tbody tr td:nth-child(3)').allTextContents();
      const newDates = await coverage.nth(0).locator('tbody tr td:last-child').allTextContents();
      assert.equal(earlierDates.reduce((sum, cell)=>sum+number(cell),0),data.records.filter(row=>!data.currentTrails.includes(row.newSection)).length);
      assert.equal(dates.reduce((sum, cell)=>sum+number(cell),0),data.records.length);
      assert.equal(newDates.reduce((sum, cell)=>sum+number(cell),0),added.filter(row=>data.currentTrails.includes(row.newSection)).length);
      await page.goto(url+'#coverage-cross');
      const cross = page.locator('#coverage-cross');
      assert.ok(await cross.evaluate(el=>el.open && el.closest('#coverage').open));
      const crossLinks = cross.locator('th[scope="row"] a');
      const crossRows = await crossLinks.evaluateAll(links=>links.map(link=>{
        const row = link.closest('tr');
        const dates = row.closest('tbody').querySelector('th[scope="rowgroup"]').textContent;
        return [dates+'|'+link.textContent, Number(row.cells[1].textContent), Number(row.cells[2].textContent), link.hash];
      }).sort());
      assert.deepEqual(crossRows,expectedCrossRows);
      assert.equal(await overflow(),false);
      const firstCrossTarget = await crossLinks.first().getAttribute('href');
      await crossLinks.first().click();
      await page.locator(firstCrossTarget+' .work-details[open]').waitFor();
      await page.goto(url+'#coverage');
      await page.locator('#coverage button[data-value="音乐与声音"]').click();
      assert.equal(await visible(),data.records.filter(row=>row.forms.includes('音乐与声音')).length);
      await page.selectOption('#region','非洲');
      assert.equal(await visible(),data.records.filter(row=>row.forms.includes('音乐与声音')&&row.areas.includes('非洲')).length);
      assert.equal(await overflow(),false);
      await page.locator('#clear').click();
      assert.equal(await visible(),data.records.length);
      await page.evaluate(()=>{location.hash='timeline'});
      await page.locator('#query').fill('赭石交叉线');
      assert.equal(await visible(),1);
      await page.selectOption('#region','中国'); assert.equal(await visible(),0);
      assert.ok(await page.locator('#empty').isVisible());
      await page.locator('#clear').click();
      assert.equal(await visible(),data.records.length);
      await page.selectOption('#topic','公共行动与权利');
      assert.ok(await visible()>2 && await visible()<data.records.length);
      await page.locator('#query').fill('无此艺术节点');
      await page.evaluate(()=>{location.hash='pairs'});
      await page.locator('#pairlist a').filter({hasText:'三毛'}).click();
      await page.waitForFunction(()=>location.hash==='#work-61' && document.querySelector('#work-61 details').open);
      assert.equal(await visible(),data.records.length);
      assert.match(await page.locator('#work-61 .sources').innerText(),/上海/);
      const next = page.locator('#work-61 .nearby a').last();
      const target = await next.getAttribute('href'); await next.click();
      await page.waitForFunction(id=>document.querySelector(id+' details').open, target);
      await page.goBack(); assert.equal(new URL(page.url()).hash,'#work-61');
      assert.equal(await overflow(),false);
      const anchorStatus=await page.locator('a[href^="#"]').evaluateAll(nodes=>nodes.every(n=>document.getElementById(n.hash.slice(1)) || [...document.querySelectorAll('template')].some(t=>t.content.querySelector('#'+CSS.escape(n.hash.slice(1))))));
      assert.ok(anchorStatus);
      const paired = page.locator('#work-61 .compare a[href^="#work-"]');
      const pairedTarget = await paired.getAttribute('href');
      await paired.click();
      await page.waitForFunction(id=>document.querySelector(id+' details').open, pairedTarget);
      await page.goto(url+'#work-61');
      assert.ok(await page.locator('#work-61 details').getAttribute('open')!==null);
      await page.goto(url+'?image-check#timeline');
      const photoWorks=page.locator('.work:has(.work-art)');
      assert.equal(await photoWorks.count(),illustrations.length);
      assert.equal(await page.locator('.chapter:has(.work-art)').count(),data.periods.length);
      assert.deepEqual((await photoWorks.locator('h4').allTextContents()).sort(),illustrations.map(i=>i.title).sort());
      await page.locator('#illustrated-only').click();
      assert.equal(await visible(),illustrations.length);
      assert.equal(await page.locator('#illustrated-only').getAttribute('aria-pressed'),'true');
      const firstImage = photoWorks.first();
      assert.ok(await firstImage.locator('.work-art').isVisible());
      assert.equal(await firstImage.locator('.work-details').getAttribute('open'),null);
      const openImage = firstImage.locator('.art-open');
      await openImage.click();
      const dialog = page.getByRole('dialog');
      assert.ok(await dialog.isVisible());
      assert.equal(await dialog.locator('h2').textContent(),await firstImage.locator('h4').textContent());
      assert.ok(await dialog.locator('img').evaluate(async img=>{await img.decode(); return img.naturalWidth>0;}));
      assert.equal(await dialog.locator('a').count(),2);
      await page.keyboard.press('Escape');
      assert.equal(await dialog.isVisible(),false);
      await page.locator('#image-viewer img').waitFor({state:'detached'});
      assert.ok(await openImage.evaluate(el=>document.activeElement===el));
      assert.equal(await overflow(),false);
      if(width===1440){
        const decoded = await photoWorks.locator('img').evaluateAll(images=>Promise.all(images.map(async img=>{
          img.loading='eager';
          await img.decode();
          return img.naturalWidth===img.width || img.naturalWidth===Number(img.getAttribute('width'));
        })));
        assert.ok(decoded.every(Boolean));
      }
      await page.locator('#clear').click();
      assert.equal(await visible(),data.records.length);
      await page.goto(url+'?view=images#timeline');
      assert.equal(await visible(),illustrations.length);
      console.log(width+'px OK, '+years.length+' works');
      await page.close();
    }
    const offline = await browser.newPage({javaScriptEnabled:false});
    await offline.goto(url); assert.equal(await offline.locator('.work').count(),data.records.length);
    assert.ok(await offline.locator('.hero-art img').evaluate(async img=>{
      await img.decode();
      return img.complete && img.naturalWidth > 0;
    }));
    const served = await offline.request.get(servedUrl);
    assert.equal(served.status(),200);
    assert.ok((await served.body()).equals(pageMarkup));
    console.log('Local preview matches the offline bundle HTML byte for byte.');
    await offline.close();
    const imagePage = await browser.newPage({viewport:{width:1440,height:960}});
    imagePage.on('pageerror', e=>errors.push(e.message));
    await imagePage.goto(new URL('#classics', servedUrl).href);
    const images = await imagePage.locator('img').evaluateAll(async nodes=>Promise.all(nodes.map(async img=>{
      img.loading = 'eager';
      await img.decode();
      return {src:img.getAttribute('src'), loaded:img.complete && img.naturalWidth > 0 && img.naturalHeight > 0};
    })));
    assert.equal(images.length,imageCount);
    assert.ok(images.every(({src,loaded})=>src.startsWith('assets/images/') && loaded));
    const webp = images.find(({src})=>src.endsWith('.webp'));
    const webpHeaders = await imagePage.request.head(new URL(webp.src, servedUrl).href);
    assert.equal(webpHeaders.headers()['content-type'],'image/webp');
    console.log(images.length+' images decoded over HTTP, including the cover and deferred classic thumbnails.');
    await imagePage.close();
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
