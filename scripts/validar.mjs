import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { empresa, faq, servicos } from '../src/dados.mjs';

const require = createRequire(import.meta.url);
const servidor = spawn(process.execPath, ['scripts/serve.mjs','--preview'], {
  env:{...process.env, PORT:'0'}, stdio:['ignore','pipe','inherit'], windowsHide:true
});
const canal = process.env.NAVEGADOR || 'chrome';
const saida = 'docs/capturas';
let navegador;
const resultados = { navegador:canal, larguras:[], acessibilidade:[], fluxos:[], desempenho:[], erros:[] };
const larguras = [[320,740],[375,812],[390,844],[430,932],[768,1024],[1024,900],[1280,800],[1440,900],[1920,1080]];

async function auditar(page, nome) {
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const falhas = await page.evaluate(async () => {
    const r = await window.axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
    return r.violations.map(v => ({id:v.id,elementos:v.nodes.map(n=>n.target)}));
  });
  assert.deepEqual(falhas,[], 'Acessibilidade em '+nome);
  resultados.acessibilidade.push({estado:nome,violacoes:falhas.length});
}
try {
  const [linha] = await once(servidor.stdout,'data');
  const base = linha.toString().match(/http:\/\/127\.0\.0\.1:\d+/)[0];
  navegador = await chromium.launch({channel:canal,headless:true});
  resultados.versao = navegador.version();
  await mkdir(saida,{recursive:true});
  const ctx = await navegador.newContext({locale:'pt-BR',reducedMotion:'reduce'});
  const page = await ctx.newPage();
  page.on('pageerror',err=>resultados.erros.push(err.message));
  page.on('console',msg=>{ if(msg.type()==='error') resultados.erros.push(msg.text()); });
  page.on('response',r=>{ if(r.status()>=400) resultados.erros.push(r.status()+' '+r.url()); });
  // Interrompe a navegação no próprio navegador antes de qualquer acesso ao WhatsApp.
  let destino;
  await ctx.route('https://wa.me/**',async route=>{
    destino = new URL(route.request().url());
    await route.fulfill({status:200,contentType:'text/html',body:'<title>Destino interceptado</title>'});
  });
  for (const [width,height] of larguras) {
    await page.setViewportSize({width,height});
    await page.goto(base);
    await page.evaluate(async()=>{
      document.querySelectorAll('img').forEach(i=>i.loading='eager');
      await Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]);
    });
    const medicao = await page.evaluate(()=>({
      largura:innerWidth, pagina:document.documentElement.scrollWidth,
      imagens:[...document.images].every(i=>i.naturalWidth>0),
      fonte:document.fonts.check('16px Archivo'),
      linksInternos:[...document.links].filter(a=>a.origin===location.origin && a.hash && !document.getElementById(a.hash.slice(1))).map(a=>a.href),
      h1:document.querySelectorAll('h1').length,
      animacoes:document.getAnimations().length
    }));
    assert.equal(medicao.pagina,width, 'Overflow em '+width);
    assert.ok(medicao.imagens && medicao.fonte);
    assert.deepEqual(medicao.linksInternos,[]);
    assert.equal(medicao.h1,1);
    assert.equal(medicao.animacoes,0);
    resultados.larguras.push(medicao);
    if ([390,768,1440].includes(width)) {
      await auditar(page,String(width));
      if (canal==='chrome') {
        await page.screenshot({path:saida+'/'+width+'-inicio.png'});
        if (width!==768) await page.screenshot({path:saida+'/'+width+'-completa.png',fullPage:true});
      }
      const visor = page.locator('.visor');
      const altura = (await visor.boundingBox()).height;
      await page.getByRole('button',{name:'Vista técnica'}).focus();
      await page.keyboard.press('Enter');
      assert.ok(await page.locator('#vista-split').isVisible());
      assert.ok(Math.abs((await visor.boundingBox()).height-altura)<2,'Altura mudou ao trocar a imagem');
      assert.equal(await page.locator('.endereco-visor').textContent(),'Split de parede');
      if (width === 1440 && canal === 'chrome') await page.screenshot({path:saida+'/1440-vista-tecnica.png'});
      await page.getByRole('button',{name:'Recepção'}).click();
      assert.ok(await page.locator('#vista-recepcao').isVisible());
      assert.equal(await page.locator('.endereco-visor').textContent(),empresa.cidade+' — '+empresa.uf);
    }
  }
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex, nofollow');
  assert.equal(await page.locator('#pedido').getAttribute('data-destino'),empresa.whatsapp);
  for (const a of await page.locator('.nav-desktop a').all()) {
    await a.click();
    assert.equal(new URL(page.url()).hash,await a.getAttribute('href'));
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('class'),'pular');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'),'principal');
  const menu = page.locator('.menu summary');
  await menu.focus();
  assert.equal(await menu.evaluate(el=>getComputedStyle(el).outlineStyle),'solid');
  await page.keyboard.press('Enter');
  assert.ok(await page.locator('.menu').evaluate(el=>el.open));
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  assert.ok(await menu.evaluate(el=>el===document.activeElement && !el.parentElement.open));
  await menu.click();
  await auditar(page,'menu aberto');
  await page.locator('.menu a[href="#servicos"]').click();
  assert.ok(!await page.locator('.menu').evaluate(el=>el.open));
  for (const d of await page.locator('.faq details').all()) {
    await d.locator('summary').focus();
    await page.keyboard.press('Space');
    assert.ok(await d.locator('.resposta').isVisible());
    await page.keyboard.press('Enter');
    assert.ok(!await d.locator('.resposta').isVisible());
  }
  assert.equal(await page.locator('.faq details').count(),faq.length);
  for (const s of servicos) {
    const box = page.locator('.servico').filter({has:page.locator('[data-servico="'+s.id+'"]')});
    if (!await box.evaluate(el=>el.open)) await box.locator('summary').click();
    await box.locator('a').click();
    assert.equal(await page.locator('#servico').inputValue(),s.id);
    assert.equal(new URL(page.url()).hash,'#orcamento');
    assert.equal(await page.locator(':focus').getAttribute('id'),'orcamento');
    await page.goBack();
  }
  for (const cta of await page.locator('#pmoc [data-servico],#higienizacao [data-servico],.casos [data-servico]').all()) {
    await cta.click();
    assert.equal(await page.locator('#servico').inputValue(),await cta.getAttribute('data-servico'));
  }
  for (const [id,ambiente,recado] of [['pmoc','comercial','Loja & escritório, 2º andar.'],['higienizacao','residencial',''],['orientacao','comercial','Não sei o modelo.']]) {
    await page.goto(base+'/?servico='+id+'#orcamento');
    assert.equal(await page.locator('#servico').inputValue(),id);
    await page.locator('#pedido button').click();
    assert.ok(await page.locator('#pedido').evaluate(el=>!el.checkValidity()));
    await page.locator('input[value="'+ambiente+'"]').check();
    await page.locator('#recado').fill(recado);
    await page.locator('#pedido button').click();
    await page.waitForURL('https://wa.me/**');
    assert.equal(destino.origin+destino.pathname,empresa.whatsapp);
    const mensagem = destino.searchParams.get('text');
    assert.ok(mensagem.includes(ambiente));
    assert.ok(mensagem.includes(id==='pmoc'?'PMOC':id==='orientacao'?'orientação':'limpeza e higienização'));
    assert.ok(recado ? mensagem.endsWith(recado) : !mensagem.endsWith('\n'));
    resultados.fluxos.push({id,ambiente,comObservacao:Boolean(recado)});
  }
  await page.goto(base+'/?servico=desconhecido#orcamento');
  assert.equal(await page.locator('#servico').inputValue(),'');
  await page.locator('#pedido button').click();
  assert.ok(await page.locator('#servico').evaluate(el=>el===document.activeElement && !el.validity.valid));
  await page.locator('#servico').selectOption('pmoc');
  assert.equal(new URL(page.url()).searchParams.get('servico'),'pmoc');
  await page.setViewportSize({width:320,height:740});
  await page.evaluate(()=>document.documentElement.style.fontSize='125%');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'Refluxo com texto ampliado');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(base);
  await page.waitForTimeout(700);
  assert.equal(await page.locator('.prancha img').evaluate(el=>getComputedStyle(el).opacity),'1');
  const semJs = await navegador.newContext({javaScriptEnabled:false, viewport:{width:375,height:812}});
  const fallback = await semJs.newPage();
  await fallback.goto(base);
  assert.ok(await fallback.locator('noscript a').isVisible());
  await fallback.locator('.menu summary').click();
  assert.ok(await fallback.locator('.menu nav').isVisible());
  await semJs.close();

  await page.goto(pathToFileURL(resolve('dist/index.html')).href);
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('#pmoc [data-servico]').click();
  assert.equal(await page.locator('#servico').inputValue(),'pmoc');
  assert.ok(await page.locator('.vista-recepcao img').evaluate(el=>el.naturalWidth>0));

  for (let i=0;i<3;i++) {
    const ctxPerf = await navegador.newContext({viewport:{width:390,height:844},isMobile:true, deviceScaleFactor:2});
    const pagina = await ctxPerf.newPage();
    await pagina.addInitScript(()=>{
      window.medicao = {lcp:0,cls:0};
      new PerformanceObserver(list=>{for(const e of list.getEntries()) window.medicao.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{for(const e of list.getEntries()) if(!e.hadRecentInput) window.medicao.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
    });
    const cdp = await ctxPerf.newCDPSession(pagina);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:1.6e6/8,uploadThroughput:750000/8});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    await pagina.goto(base);
    await pagina.waitForFunction(()=>window.medicao.lcp>0);
    await pagina.waitForTimeout(800);
    const perf = await pagina.evaluate(()=>({
      ...window.medicao, recursos:performance.getEntriesByType('resource').length,
      bytes:performance.getEntriesByType('resource').reduce((total,r)=>total+r.transferSize,performance.getEntriesByType('navigation')[0].transferSize),
    }));
    resultados.desempenho.push(perf);
    assert.ok(perf.cls<=.1,'CLS acima do limite');
    await ctxPerf.close();
  }
  assert.deepEqual(resultados.erros,[]);
  await writeFile('docs/testes-'+canal+'.json',JSON.stringify(resultados,null,2)+'\n');
  console.log('Passou em '+canal+': '+larguras.length+' larguras, formulários, serviços, FAQ, teclado, links internos, axe e desempenho.');
} finally {
  await navegador?.close();
  servidor.kill();
}
