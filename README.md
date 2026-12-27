# Dark Word

Extensão de navegador que deixa o **Wordle** e o **Spelling Bee**, do New York Times, no modo escuro. Gratuita e de código aberto. Desenvolvida por **La.BUILD**.

![Wordle antes e depois da extensão](docs/screenshots/01-wordle.png)

## Por que existe

As extensões que forçam modo escuro não funcionam bem nessas duas páginas ao mesmo tempo. Esta cuida só das duas.

## O que ela faz

- Liga o modo escuro do próprio NYT nos dois jogos e corrige o que ele deixa claro: cabeçalho, telas de abertura, arquivo do Spelling Bee e tela de fim de jogo grátis.
- Tem um interruptor para cada jogo e um para os dois.
- Mantém as cores do jogo: verde, amarelo e cinza continuam com o mesmo significado.
- Avisa o Dark Reader para não mexer nessas páginas, evitando que os dois modos escuros se misturem.

![Spelling Bee antes e depois da extensão](docs/screenshots/02-spelling-bee.png)

<img src="docs/screenshots/03-painel.png" width="258" alt="Painel com os interruptores Os dois, Wordle e Spelling Bee">

## Instalação

Funciona no Chrome, Edge, Brave e Opera atualizados. Não está nas lojas de extensões: a instalação é manual.

1. Nesta página, clique em **Code → Download ZIP** e extraia em uma pasta que você não vá apagar.
2. Abra `chrome://extensions` (no Edge, `edge://extensions`) e ligue o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** (no Edge, **Carregar sem pacote**) e escolha a pasta `extensao`.
4. Recarregue as abas que já estavam abertas.

**Atualizar:** substitua os arquivos da pasta e clique em recarregar na página de extensões.

## Privacidade

Não coleta nem envia nada. Só guarda no navegador quais jogos estão ligados, e só roda nas páginas do Wordle e do Spelling Bee.

## Limitações

- O NYT muda as páginas com frequência; alguma tela pode voltar a aparecer clara.
- Outras extensões de modo escuro, além do Dark Reader, precisam ser desligadas nessas páginas.
- Os anúncios mantêm as cores deles.

## In English

Dark Word is a browser extension that gives NYT's Wordle and Spelling Bee a proper dark mode, with one switch per game. It works alongside Dark Reader. The popup is in Portuguese.

## Contribuir

Problemas e ideias são bem-vindos nas issues. Não inclua dados pessoais nem conteúdo de outras pessoas em textos e capturas. Contribuições são aceitas sob a mesma licença.

## Licença

Copyright © 2026 La.BUILD. Software livre sob a [GNU GPL v3.0 apenas](LICENSE) (`GPL-3.0-only`), sem qualquer garantia. Projeto independente, sem vínculo com o The New York Times. Wordle e Spelling Bee são marcas dos respectivos donos.
