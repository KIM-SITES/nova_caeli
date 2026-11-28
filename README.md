# Nova Caeli Climatização

Site institucional de apresentação comercial para a Nova Caeli, em Avaré (SP). A foto da recepção abre a página. Os serviços, o PMOC e a higienização levam a um pedido de orçamento com o contexto da escolha.

**Para apresentar o pacote pronto**, extraia o ZIP e abra `dist/index.html` em um navegador. Mantenha a pasta `dist` completa. As imagens e fontes acompanham a apresentação.

## Executar localmente

Use Node.js 22 ou superior. Na raiz do projeto, execute os comandos abaixo e abra [a prévia local](http://127.0.0.1:4173/).

```sh
npm ci
npm run dev
```

O servidor de desenvolvimento recompila a página ao recarregar a raiz. Para conferir a edição de produção, encerre o servidor anterior com Ctrl+C e execute:

```sh
npm run build
npm run preview
```

O build gera `dist/`, com HTML, CSS, JavaScript, imagens e fonte locais. Ele usa apenas módulos do Node.js. A instalação das dependências de desenvolvimento habilita os testes.

## Validar

```sh
npm run check
npm test
```

O teste abre o Chrome instalado na máquina, inicia um servidor em uma porta local livre e grava as evidências em `docs/`. Para usar o Edge no PowerShell:

```powershell
$env:NAVEGADOR = 'msedge'
npm test
Remove-Item Env:NAVEGADOR
```

A navegação para o WhatsApp é interceptada localmente nos testes. No site, o visitante escolhe o serviço e o ambiente, pode acrescentar uma observação e confirma o envio no próprio WhatsApp. O formulário usa apenas a memória da página. O parâmetro de URL contém somente o identificador do serviço.

## Deploy de demonstração na Vercel

1. Importe este repositório em um projeto de demonstração na Vercel. Use a raiz do repositório como **Root Directory**.
2. Selecione **Other** como **Framework Preset**. O arquivo `vercel.json` define **Build Command** como `npm run build` e **Output Directory** como `dist`. O projeto dispensa variáveis de ambiente.
3. Gere o deployment e use o endereço de prévia da Vercel na apresentação. Confira a abertura, a alternância da imagem e o orçamento de PMOC na URL gerada.
4. Mantenha a identificação de proposta demonstrativa, a diretiva HTML `noindex, nofollow` e o cabeçalho HTTP equivalente durante a apresentação. O `robots.txt` permite que o robô leia a diretiva. O domínio oficial fica reservado a uma publicação autorizada pela empresa.

O diretório publicado contém apenas os arquivos do site. Os originais de referência, a documentação e os testes ficam no código-fonte. [Configuração de builds na Vercel](https://vercel.com/docs/builds/configure-a-build).

## Editar o projeto

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| `src/dados.mjs` | Contatos, serviços, equipamentos, FAQ e caminhos das imagens |
| `src/pagina.mjs` | HTML semântico gerado no build, navegação, metadados e dados estruturados locais |
| `src/estilo.css` | Tokens, tipografia, componentes, estados, movimento e adaptações de layout |
| `src/site.js` | Seletor de imagem, navegação e composição da mensagem |
| `src/icones.mjs`, `scripts/diagramas.mjs` | Ícones funcionais e desenhos explicativos |
| `public/` | Marca preparada para tela, fotografia em WebP, favicon e Archivo com sua licença |
| `materiais/` | Direção visual e as duas imagens originais fornecidas |
| `docs/capturas/` | Abertura em três larguras e páginas completas em desktop e celular |

Para incluir um trabalho real, acrescente a foto autorizada em `public/assets/fotos/` e um item a `trabalhos` em `src/dados.mjs`. Cada item usa `src`, `alt`, `largura`, `altura` e `descricao`. A galeria aparece somente quando a lista contém trabalhos.

A direção artística, as fontes e os registros de verificação estão em [DESIGN.md](DESIGN.md) e [VALIDACAO.md](VALIDACAO.md).
