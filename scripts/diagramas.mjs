// Pranchas vetoriais em projeção paralela. Modelos genéricos, sem especificações de fabricante.
const linhas = (quantidade, desenhar) => Array.from({ length: quantidade }, (_, i) => desenhar(i)).join('\n');

export function split() {
  const grades = linhas(30, i => `<path d="M${24 + 10*i} -51 v36" stroke="#829e9a" stroke-width="1.3"/>`);
  const tomadas = linhas(4, i => `<rect x="19" y="${-53 + 9*i}" width="300" height="4" rx="2" fill="#637e7d"/>`);
  const aletas = linhas(21, i => `<path d="M${17 + 17*i} 89 l2 12" stroke="#809d9a" stroke-width="1.2"/>`);
  const fluxos = linhas(10, i => {
    const x=102+i*34, y=246-i*7;
    return `<path d="M${x} ${y} c4 51 37 72 4 109 s-12 66 12 87" fill="none" stroke="url(#fluxo)" stroke-width="${i%3===0?2:1.2}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 440">
  <defs>
    <linearGradient id="tampa" x2=".15" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff"/><stop offset=".54" stop-color="#eef4ef"/><stop offset=".88" stop-color="#dae6df"/><stop offset="1" stop-color="#c2d1cb"/></linearGradient>
    <linearGradient id="lateral" x2="1" y2=".65"><stop stop-color="#d0ddd7"/><stop offset=".7" stop-color="#b4c6bf"/><stop offset="1" stop-color="#9db3ad"/></linearGradient>
    <linearGradient id="fluxo" x1="0" x2=".3" y2="1"><stop stop-color="#528e99"/><stop offset=".55" stop-color="#70a6ac"/><stop offset="1" stop-color="#97c9c8" stop-opacity=".1"/></linearGradient>
  </defs>
  <g stroke="#54908b" stroke-width=".7" fill="none" opacity=".4" stroke-dasharray="4 5">
    <path d="M28 157 L504 52 M63 278 L539 174 M439 41 L439 256 M100 108 L100 306"/>
  </g>
  ${fluxos}
  <g transform="translate(70 167) matrix(1 -.22 0 1 0 0)" stroke-linejoin="round">
    <path d="M5 0 L59 -40 Q63 -43 72 -43 H409 Q417 -43 419 -35 L367 6Z" fill="#ecf2ed" stroke="#728f88" stroke-width="1.7"/>
    <g transform="matrix(1 0 -.97 .72 34 1)">${tomadas}${grades}</g>
    <path d="M359 2 L412 -40 Q421 -43 424 -29 Q431 -2 423 38 Q420 58 408 69 L366 104 Q363 106 356 105 Z" fill="url(#lateral)" stroke="#708880" stroke-width="1.7"/>
    <path d="M366 15 L410 -18 Q416 -23 417 -15 Q420 14 411 39 L375 69" stroke="#93aaa2" fill="none"/>
    <path d="M1 9 Q2 -1 13 -2 H353 Q362 -2 366 8 Q376 34 372 63 Q370 82 362 102 Q359 109 349 109 H14 Q2 109 1 99 Q-6 59 1 9Z" fill="url(#tampa)" stroke="#738e86" stroke-width="1.8"/>
    <path d="M5 10 Q5 4 16 4 H352 Q359 4 361 10" stroke="white" stroke-width="2.8" fill="none"/>
    <path d="M1 79 Q38 81 79 79 L368 76" fill="none" stroke="#a4b7af" stroke-width="1.2"/>
    <path d="M10 85 H359 L353 101 H16 Q11 101 10 95Z" fill="#385254" stroke="#758e84"/>
    ${aletas}
    <path d="M12 93 L355 90 L351 98 L17 102Z" fill="#b5c8be" stroke="#768f87"/>
    <path d="M16 103 L350 100" stroke="#fff" fill="none"/>
    <path d="M362 14 Q370 39 364 72" fill="none" stroke="#aebfb7"/>
    <text x="304" y="55" font-family="Arial,sans-serif" font-size="13" fill="#708881">23°</text>
    <circle cx="333" cy="50" r="1.8" fill="#669b77"/>
  </g>
  <g fill="none" stroke="#597e79" stroke-width="1.1">
    <path d="M328 89 L303 46 H200"/><circle cx="328" cy="89" r="3" fill="#edf5ef"/>
    <path d="M284 278 L325 321 H411"/><circle cx="284" cy="278" r="3" fill="#edf5ef"/>
  </g>
  <g fill="#254e60" font-family="Arial,sans-serif" font-size="19">
    <text x="200" y="37">Entrada de ar</text><text x="327" y="346">Saída de ar</text>
  </g></svg>`;
}

export function filtro() {
  const malha = `<pattern id="rede" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e5f1ed"/><path d="M0 0 H8 V8" fill="none" stroke="#538989" stroke-width="1.2"/></pattern>`;
  const placa = (x,y,cor,preenchimento) => `<g transform="translate(${x} ${y}) matrix(.9 -.21 -.25 .84 0 0)">
    <rect x="0" y="0" width="292" height="161" rx="8" fill="${preenchimento}" stroke="${cor}" stroke-width="3"/>
    ${linhas(4, i => `<path d="M${18+i*84} 6 V155" stroke="${cor}" stroke-width="3"/>`)}
    <path d="M5 80 H287" fill="none" stroke="${cor}" stroke-width="3"/>
    <rect x="6" y="6" width="280" height="149" rx="5" stroke="${cor}" stroke-width="1.5" fill="none"/>
  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 318"><defs>${malha}</defs>
    <g fill="none" stroke="#789b9c" stroke-dasharray="4 6"><path d="M118 115 l89 46 M82 250 l89 46 M389 55 l82 46"/></g>
    ${placa(117,112,'#81a8a6','#e1eeea')}${placa(148,129,'#538d89','url(#rede)')}${placa(182,147,'#356c6f','url(#rede)')}
    <g fill="none" stroke="#377988" stroke-width="2.2" stroke-linecap="round">${linhas(4,i=>`<path d="M${64+i*2} ${159+i*12} q-23 0 -36 -9 m8 0 l-8 0 3 7"/>`)}</g>
    <g fill="#618589">${linhas(18,i=>`<circle cx="${420+(i*17)%58}" cy="${116+(i*13)%68}" r="${1.5+i%3}"/>`)}</g></svg>`;
}

