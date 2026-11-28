const formas = {
  pino: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
  conversa: '<path d="M20.2 16.5A9 9 0 1 0 4 17l-1 4 4.6-1.2a9 9 0 0 0 12.6-3.3Z"/><path d="M8 9h8M8 13h5"/>',
  ar: '<path d="M2 8h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M3 16h5a3 3 0 1 1-3 3"/>',
  split: '<rect x="2" y="5" width="20" height="9" rx="2"/><path d="M4 11h16M15 8h3M6 17l-1 3m7-3v4m5-4 1 3"/>',
  cassete: '<path d="m2 10 10-6 10 6-10 6Z M2 10v3l10 6 10-6v-3"/><path d="m7 10 5-3 5 3-5 3Z"/>',
  piso: '<path d="M3 6h17l1 11H2Z M4 9h15M3 14h17M6 18v2m11-2v2"/>',
  vrf: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M6 6h12M6 8h12M7 19h10"/><circle cx="12" cy="13" r="3.3"/><path d="m10 11 4 4m0-4-4 4"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 11h18m-14 5 2 2 4-4"/>',
  plano: '<path d="M5 3h10l4 4v14H5Z M14 3v5h5M8 12h8M8 16h6"/>',
  chave: '<path d="m13 12-8 8a2 2 0 0 1-3-3l8-8a6 6 0 0 1 8-7l-4 4 3 3 4-4a6 6 0 0 1-8 7Z"/>',
  tubo: '<path d="M3 4h7v7h6v-2h5v8h-2v2H8a5 5 0 0 1-5-5Z M2 4h9M17 8h5"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  local: '<path d="M3 21h18M5 21V6l9-3v18m0-12h5v12M8 9h2M8 13h2M8 17h2"/>',
};

export function icone(nome) {
  return `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${formas[nome]}</svg>`;
}

