# Validação da proposta Nova Caeli

Verificação realizada em **28 de novembro de 2026**, sobre o HTML de produção. O navegador recebeu os arquivos de um servidor HTTP local, em perfil isolado. A abertura direta de `dist/index.html` também foi exercitada.

## Navegadores e tamanhos

Chrome **158.0.8127.38** e Edge **158.0.4370.45**, controlados pelo Playwright no Windows. Cada navegador passou pelas nove larguras do briefing.

| Largura | Altura testada | Resultado |
| ---: | ---: | --- |
| 320 | 740 | Conteúdo dentro da largura, imagens carregadas |
| 375 | 812 | Conteúdo dentro da largura, imagens carregadas |
| 390 | 844 | Menu móvel, interação por teclado e captura integral |
| 430 | 932 | Conteúdo dentro da largura, imagens carregadas |
| 768 | 1024 | Navegação de tablet, captura da abertura |
| 1024 | 900 | Conteúdo dentro da largura, imagens carregadas |
| 1280 | 800 | Conteúdo dentro da largura, imagens carregadas |
| 1440 | 900 | Navegação desktop e captura integral |
| 1920 | 1080 | Conteúdo dentro da largura, imagens carregadas |

Em todas as larguras houve um único H1, fonte carregada e destinos internos válidos. Com movimento reduzido, a página apresentou zero animações ativas. Também foi verificado o refluxo a 320 px com a fonte-raiz ampliada a 125%.

## Interações exercitadas

- **Abertura.** Clique e tecla Enter alternaram entre recepção e esquema técnico. O estado pressionado identifica a escolha. O teste mede a altura antes e depois da troca, com tolerância de 2 px.
- **Navegação.** Os cinco links do cabeçalho chegaram às respectivas âncoras. No celular, o menu abriu, fechou por Escape, devolveu o foco ao controle e recolheu após a escolha de seção.
- **Catálogo.** Os sete serviços foram abertos e seus links preencheram o campo correto. Voltar no navegador permitiu retomar o catálogo. Os CTAs dedicados de PMOC e higienização e os três atalhos de assistência também passaram.
- **Formulário.** O navegador barrou serviço e ambiente ausentes. O link direto restaurou um serviço válido e deixou o campo vazio para uma opção desconhecida. A escolha de outra opção atualizou a URL.
- **WhatsApp.** Foram verificados PMOC comercial com observação, higienização residencial sem observação e pedido de orientação. O teste interceptou a navegação no próprio navegador, conferiu o número `5514998739769`, o ambiente, os acentos e a observação com `&`. Nenhuma mensagem foi enviada.
- **FAQ.** As seis perguntas abriram e fecharam por teclado. Os textos são entregues no HTML inicial.
- **Foco.** O link de salto apareceu na primeira tabulação e levou ao conteúdo principal. O foco do orçamento foi conferido depois de cada CTA. Em um percurso adicional com Tab e Shift+Tab no Chrome, 45 alvos em 320/390 px e 50 em 768/1440 px apresentaram foco visível e centro desobstruído.
- **Acessibilidade automatizada.** Axe-core, com regras WCAG A/AA aplicáveis até 2.2, retornou zero violações em 390, 768 e 1440 px e com o menu aberto, em ambos os navegadores.
- **Sem JavaScript.** O menu nativo e o link direto para o WhatsApp continuaram disponíveis. A composição personalizada de mensagem usa JavaScript.
- **Abertura por arquivo.** O HTML local carregou a fotografia e permitiu selecionar PMOC no orçamento. Os canais externos precisam de conexão.
- **Erros.** Os testes encerraram com zero exceções de página, erros de console e respostas HTTP de erro nos recursos monitorados.

## Desempenho medido

Três carregamentos frios por navegador, viewport de 390 × 844, DPR 2, CPU com desaceleração de 4×, latência de 100 ms, download de 1,6 Mbit/s e upload de 750 kbit/s. LCP mede quando o maior elemento visível foi pintado. CLS mede deslocamentos inesperados na composição.

| Navegador | LCP mediano | CLS observado | Transferência inicial medida |
| --- | ---: | ---: | ---: |
| Chrome | 1,084 s | 0,000004 | 208,6 KiB |
| Edge | 1,072 s | 0,000004 | 208,6 KiB |

Medições de laboratório em servidor local, sem compressão HTTP. Não são métricas de usuários reais. A página carrega uma fonte WOFF2 local, fotografias em WebP e JavaScript de interface sem framework em tempo de execução.

## Revisão visual e correções

A página inteira foi inspecionada nas capturas desktop e mobile. A primeira versão dava mais destaque ao desenho de um equipamento do que ao local da empresa. A abertura final começa pela recepção. A vista técnica passou para um controle manual, com legenda afastada da grelha. A trama do desenho de higienização ganhou espaçamento para continuar legível no celular.

O título recebeu quebras que mantêm “com precisão” na mesma linha no tablet. O processamento da placa separou os canais do verde e do azul para preservar o floco dentro do símbolo. Uma regressão de altura durante a troca da vista foi reproduzida, corrigida e incorporada ao teste automatizado.

- [Abertura desktop](docs/capturas/1440-inicio.png) e [página desktop completa](docs/capturas/1440-completa.png)
- [Abertura mobile](docs/capturas/390-inicio.png) e [página mobile completa](docs/capturas/390-completa.png)
- [Tablet](docs/capturas/768-inicio.png) e [vista técnica](docs/capturas/1440-vista-tecnica.png)
- [Resultados brutos do Chrome](docs/testes-chrome.json) e [resultados brutos do Edge](docs/testes-msedge.json)

## Build e limites da verificação

`npm run check`, `npm run build` e `npm test` passaram. Uma extração independente do código versionado também gerou os mesmos 13 arquivos de produção, comparados por SHA-256 com normalização de LF/CRLF apenas nos arquivos de texto. A configuração de publicação aponta para `dist`, com diretivas de demonstração no HTML e nos cabeçalhos da Vercel.

A auditoria usou navegadores Chromium, emulação de viewport e revisão visual. Safari, Firefox, um leitor de tela e aparelhos físicos ficaram fora da amostra. O verificador auxiliar da TasteSkill teve timeout na leitura da página local. Os resultados apresentados acima vêm da suíte Playwright/axe e das capturas que puderam ser verificadas.

A Entrear foi examinada pelo código e pelas capturas locais. O domínio da Nova Caeli e o Instagram não responderam à consulta automatizada. O Linktree oficial confirmou canais e prioridades comerciais. Foram verificados os destinos configurados, sem testar entrega de e-mail, atendimento telefônico, envio pelo WhatsApp ou disponibilidade contínua de plataformas externas. O deploy público não foi executado.
