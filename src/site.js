const pedido = document.querySelector('#pedido');
const servico = pedido.elements.servico;
const menu = document.querySelector('.menu');
const itensNav = document.querySelectorAll('.nav-desktop a');
pedido.hidden = false;

const seletorVista = document.querySelector('.troca-vista');
seletorVista.hidden = false;
seletorVista.addEventListener('click', event => {
  const escolha = event.target.closest('button');
  if (!escolha) return;
  for (const botao of seletorVista.querySelectorAll('button')) {
    const ativo = botao === escolha;
    botao.setAttribute('aria-pressed', String(ativo));
    document.getElementById(botao.getAttribute('aria-controls')).hidden = !ativo;
  }
  const legenda = seletorVista.parentElement.querySelector('.endereco-visor');
  legenda.textContent = escolha.getAttribute('aria-controls') === 'vista-split'
    ? 'Split de parede'
    : legenda.dataset.local;
});

function restaurarServico() {
  const escolhido = new URL(location.href).searchParams.get('servico');
  servico.value = escolhido || '';
}
restaurarServico();
if (location.protocol !== 'file:') window.addEventListener('popstate', restaurarServico);

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!menu.contains(event.target) || link) menu.open = false;
  if (!link?.dataset.servico || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  servico.value = link.dataset.servico;
  if (location.protocol === 'file:') location.hash = 'orcamento';
  else history.pushState(null,'',link.href);
  const destino = document.getElementById('orcamento');
  destino.focus({preventScroll:true});
  destino.scrollIntoView();
});

menu.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});
window.matchMedia('(min-width:47.51rem)').addEventListener('change', event => {
  if (event.matches) menu.open = false;
});

servico.addEventListener('change', () => {
  if (location.protocol === 'file:') return;
  const url = new URL(location.href);
  if (servico.value) url.searchParams.set('servico', servico.value);
  else url.searchParams.delete('servico');
  history.replaceState(null,'',url);
});

pedido.addEventListener('submit', event => {
  event.preventDefault();
  const ambiente = pedido.elements.ambiente.value;
  const observacao = pedido.elements.recado.value.trim();
  const nome = servico.selectedOptions[0].textContent;
  const frase = servico.value === 'orientacao'
    ? `Olá, Nova Caeli! Preciso de orientação sobre climatização para um ambiente ${ambiente}.`
    : `Olá, Nova Caeli! Gostaria de solicitar um orçamento para ${nome === 'PMOC' ? nome : nome.toLocaleLowerCase('pt-BR')} em um ambiente ${ambiente}.`;
  const url = new URL(pedido.dataset.destino);
  url.searchParams.set('text', observacao ? frase + '\n\n' + observacao : frase);
  location.assign(url.href);
});

// O indicador acompanha a posição de leitura sem alterar o histórico do visitante.
const secoes = [...document.querySelectorAll('main > section[id],footer[id]')];
const destinos = { inicio:'inicio', servicos:'servicos', pmoc:'pmoc', higienizacao:'servicos', sobre:'sobre', orcamento:'contato', contato:'contato' };
function indicar(id) {
  for (const item of itensNav) {
    if (item.hash === '#' + destinos[id]) item.setAttribute('aria-current','location');
    else item.removeAttribute('aria-current');
  }
}
indicar('inicio');
const observador = new IntersectionObserver(entries => {
  const atual = entries.filter(entry => entry.isIntersecting).at(-1);
  if (atual) indicar(atual.target.id);
}, {rootMargin:'-12% 0px -55% 0px'});
secoes.forEach(secao => observador.observe(secao));

