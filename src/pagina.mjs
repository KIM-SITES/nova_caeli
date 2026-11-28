import { empresa as e, servicos, faq, imagens, equipamentos, trabalhos } from './dados.mjs';
import { icone } from './icones.mjs';

const nav = [['inicio','Início'],['servicos','Serviços'],['pmoc','PMOC'],['sobre','Sobre'],['contato','Contato']];
const links = () => nav.map(([id,nome]) => `<a href="#${id}">${nome}</a>`).join('');
const marca = (clara = false) => `<img class="marca" src="${clara ? imagens.marcaClara : imagens.marca}" width="316" height="79" alt="Nova Caeli Climatização">`;
const pedir = (texto = 'Solicitar orçamento', id = '', classe = 'botao') => `<a class="${classe}" href="${id ? '?servico='+id : ''}#orcamento" ${id ? 'data-servico="'+id+'"' : ''}>${icone('conversa')}${texto}</a>`;
const servico = s => `<details class="servico" name="catalogo" ${s.id==='higienizacao'?'open':''}><summary>${icone(s.icone)}<span>${s.nome}</span><i aria-hidden="true"></i></summary><div class="resposta"><p>${s.texto}</p>${pedir('Orçar este serviço',s.id,'acao-texto')}</div></details>`;
const mapa = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.rua + ', ' + e.cidade + ' - '+e.uf);
const titulo = 'Nova Caeli Climatização em Avaré | Proposta demonstrativa';
const descricao = 'Higienização, manutenção, instalação e PMOC para residências e empresas em Avaré, SP. Conheça a Nova Caeli e prepare seu orçamento pelo WhatsApp.';
const schema = { '@context':'https://schema.org', '@type':'HVACBusiness', name:e.nome, telephone:e.telefone, email:e.email, address:{'@type':'PostalAddress', streetAddress:e.rua, addressLocality:e.cidade, addressRegion:e.uf, addressCountry:'BR'}, sameAs:[e.instagram,e.linktree] };

export function pagina() {
return `<!doctype html>
<html lang="pt-BR" data-type="service"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo}</title><meta name="description" content="${descricao}"><meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#f6f8f4"><meta name="page-type" content="service"><meta name="site-kind" content="service"><meta property="og:locale" content="pt_BR"><meta property="og:type" content="website"><meta property="og:title" content="${titulo}"><meta property="og:description" content="${descricao}">
<link rel="icon" href="./assets/brand/simbolo.png"><link rel="stylesheet" href="./estilo.css"><script defer src="./site.js"></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body>
<a class="pular" href="#principal">Pular para o conteúdo</a>
<header class="cabecalho"><div class="wrap cab-inner"><a class="marca-link" href="#inicio" aria-label="Nova Caeli, início">${marca()}</a>
<nav class="nav-desktop" aria-label="Navegação principal">${links()}</nav>
<div class="cab-acoes">${pedir('Solicitar orçamento','','botao cab-orcar')}
<details class="menu"><summary aria-label="Menu de navegação">${icone('menu')}<span>Menu</span></summary><nav aria-label="Navegação móvel">${links()}<a href="#orcamento">Solicitar orçamento</a></nav></details></div></div></header>
<main id="principal" tabindex="-1">
<section class="hero" id="inicio" aria-labelledby="titulo"><div class="wrap">
<div class="hero-grid"><div class="hero-copy" data-enter>
<p class="localidade">${icone('pino')} ${e.cidade} <span>/</span> São Paulo</p>
<h1 id="titulo">Climatização<br> com precisão<br> <em>e cuidado.</em></h1>
<p class="lead">Instalação, higienização e manutenção de ar&#8209;condicionado para a sua casa ou empresa.</p>
<div class="acoes">${pedir()}<a class="secundario" href="#servicos">Conhecer serviços</a></div></div>
<div class="visor" data-visual>
<div class="vista-recepcao" id="vista-recepcao"><img src="${imagens.recepcao}" srcset="${imagens.recepcaoMenor} 400w, ${imagens.recepcao} 684w" sizes="(max-width:760px) 90vw, 47vw" width="684" height="624" alt="Orquídeas na entrada e a marca Nova Caeli na parede da recepção em Avaré." fetchpriority="high"></div>
<div class="prancha" id="vista-split" hidden><img src="${imagens.split}" width="600" height="440" alt="Split de parede com entrada de ar pela parte superior e saída pelas aletas inferiores."></div>
<div class="visor-base"><div class="troca-vista" role="group" aria-label="Escolher imagem" hidden><button type="button" aria-controls="vista-recepcao" aria-pressed="true">Recepção</button><button type="button" aria-controls="vista-split" aria-pressed="false">Vista técnica</button></div><span class="endereco-visor" data-local="${e.cidade} — ${e.uf}">${e.cidade} — ${e.uf}</span></div></div></div>
<div class="equip"><p>Equipamentos atendidos</p><ul>${equipamentos.map(([nome,i])=>`<li>${icone(i)}${nome}</li>`).join('')}</ul></div></div></section>

<section id="servicos" class="bloco"><div class="wrap dupla catalogo"><div class="intro"><p class="categoria">Serviços</p><h2>Do primeiro aparelho à manutenção.</h2><p>Escolha o que você precisa para conhecer o serviço e pedir um orçamento.</p></div>
<div class="lista">${servicos.map(servico).join('')}</div></div></section>

<section id="pmoc" class="pmoc bloco"><div class="wrap dupla"><div><p class="categoria">Climatização para empresas</p><h2>PMOC</h2><p class="subtitulo">Plano de Manutenção, Operação e Controle</p><p>O plano reúne os equipamentos, as atividades previstas e o histórico de manutenção. Assim, quem cuida do imóvel consegue acompanhar o sistema e as condições de qualidade do ar.</p><p class="nota-pmoc">A <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13589.htm">Lei 13.589/2018</a> prevê o PMOC para edifícios de uso público e coletivo com ambientes climatizados artificialmente.</p>${pedir('Solicitar orçamento de PMOC','pmoc','botao claro')}</div>
<div class="folha"><div class="folha-top">${icone('plano')}<span>Organização do plano</span></div><ol>
<li><h3>Identificar</h3><p>Quais sistemas atendem cada ambiente?</p></li>
<li><h3>Planejar</h3><p>Quais cuidados devem entrar na rotina e com que frequência?</p></li>
<li><h3>Registrar</h3><p>O que foi feito e o que precisa de acompanhamento?</p></li>
</ol></div></div></section>

<section id="higienizacao" class="bloco higiene"><div class="wrap dupla">
<div class="filtro"><img src="${imagens.filtro}" loading="lazy" width="520" height="318" alt="Esquema das telas de um filtro que retém partículas na passagem do ar."></div>
<div><p class="categoria">Higienização</p><h2>O caminho do ar começa no filtro.</h2><p>A poeira retida nos filtros dificulta a passagem do ar. A higienização remove impurezas também dos componentes internos, ajuda a conservar o equipamento e favorece seu funcionamento.</p>
${pedir('Orçar higienização','higienizacao','acao-texto')}</div></div></section>

<section class="manut bloco"><div class="wrap"><h2>Quando procurar assistência?</h2><div class="casos">
${[['preventiva','O aparelho está funcionando','Combine uma revisão preventiva conforme o uso do ambiente e as orientações do fabricante.'],['corretiva','O aparelho apresentou falha','Conte à equipe o que mudou, quando o problema começou e qual é o modelo do aparelho.'],['infraestrutura','O imóvel está em obra','Planeje a passagem da tubulação enquanto os pontos de instalação ainda estão acessíveis.']].map(([id,t,p])=>`<article><h3>${t}</h3><p>${p}</p><a class="link" href="?servico=${id}#orcamento" data-servico="${id}">${servicos.find(s=>s.id===id).nome}</a></article>`).join('')}</div></div></section>

<section id="sobre" class="sobre bloco"><div class="wrap dupla"><div><p class="categoria">Sobre a Nova Caeli</p><h2>Climatização aqui em Avaré.</h2><p>Na ${e.nome}, a conversa pode começar com a escolha de um aparelho para casa ou com o planejamento da manutenção de uma empresa.</p>
<address>${icone('pino')}<div><strong>${e.rua}</strong><br>${e.cidade}, São Paulo<br><a class="link" href="${mapa}">Ver no mapa</a></div></address></div>
<img class="recepcao" loading="lazy" width="684" height="624" sizes="(max-width: 760px) 90vw, 48vw" srcset="${imagens.recepcaoMenor} 400w, ${imagens.recepcao} 684w" src="${imagens.recepcao}" alt="Recepção da Nova Caeli em Avaré, com a marca na parede, poltronas claras e orquídeas junto à entrada."></div></section>
${trabalhos.length ? `<section class="wrap bloco"><h2>Trabalhos realizados</h2>${trabalhos.map(t=>`<figure><img src="${t.src}" alt="${t.alt}" width="${t.largura}" height="${t.altura}" loading="lazy"><figcaption>${t.descricao}</figcaption></figure>`).join('')}</section>` : ''}

<section class="bloco faq"><div class="wrap dupla"><div><p class="categoria">Dúvidas frequentes</p><h2>Antes de pedir um orçamento.</h2></div><div class="lista">${faq.map(([q,a])=>`<details><summary><span>${q}</span><i aria-hidden="true"></i></summary><div class="resposta"><p>${a}</p></div></details>`).join('')}</div></div></section>

<section id="orcamento" class="orcamento bloco" tabindex="-1"><div class="wrap dupla"><div><p class="categoria">Orçamento pelo WhatsApp</p><h2>De que serviço você precisa?</h2><p>Escolha o serviço e conte um pouco sobre o local. Você confere a mensagem e confirma o envio no WhatsApp.</p><a class="fone" href="${e.whatsapp}">${icone('conversa')}${e.telefone}</a></div>
<form id="pedido" data-destino="${e.whatsapp}" hidden autocomplete="off"><label for="servico">Serviço</label><select id="servico" name="servico" required><option value="">Selecione o serviço</option>${servicos.map(s=>`<option value="${s.id}">${s.nome}</option>`).join('')}<option value="orientacao">Preciso de orientação</option></select>
<fieldset><legend>Tipo de ambiente</legend><div class="ambientes">${['Residencial','Comercial'].map(t=>`<label><input type="radio" name="ambiente" value="${t.toLowerCase()}" required>${t}</label>`).join('')}</div></fieldset>
<label for="recado">Conte o que precisa <span>(opcional)</span></label><textarea id="recado" name="recado" rows="3" maxlength="600" placeholder="Ex.: o aparelho da sala começou a pingar…"></textarea><button class="botao" type="submit">${icone('conversa')}Continuar no WhatsApp</button></form>
<noscript><p><a class="botao" href="${e.whatsapp}">Pedir orçamento no WhatsApp</a></p></noscript></div></section>
</main>
<footer id="contato"><div class="wrap"><div class="footer-grid"><div><a href="#inicio" aria-label="Nova Caeli, início">${marca(true)}</a><address>${e.rua}<br>${e.cidade} — ${e.uf}</address></div>
<div><h3>Navegação</h3><nav aria-label="Rodapé">${links()}</nav></div>
<div><h3>Serviços</h3><a href="#higienizacao">Higienização</a><a href="#pmoc">PMOC</a><a href="#servicos">Todos os serviços</a></div>
<div><h3>Contato</h3><a href="${e.whatsapp}">${e.telefone}</a><a href="mailto:${e.email}">${e.email}</a><a href="${e.instagram}">Instagram</a></div></div>
<div class="rodape-base"><span>${e.nome}</span><span>Proposta demonstrativa</span></div></div></footer></body></html>`;
}

