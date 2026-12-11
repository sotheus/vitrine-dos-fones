# Vitrine dos Fones

**O melhor áudio pelo preço certo.**

A Vitrine dos Fones é um projeto editorial sobre fones de ouvido, áudio, guias de compra e comparativos. O site usa Astro e organiza os artigos em arquivos Markdown/MDX para facilitar a manutenção do conteúdo.

## Conteúdo

- **Artigos:** arquivos em `src/data/blog/`.
- **Autores/editoria:** arquivos em `src/data/authors/`.
- **Páginas institucionais:** arquivos em `src/data/otherPages/`.
- **Página inicial:** `src/pages/index.astro`.
- **Identidade visual e navegação:** `src/styles/` e `src/config/`.
- **Imagens:** imagens ilustrativas podem ser referenciadas por URL HTTPS no campo `heroImage`. Para imagens próprias, use arquivos estáticos em `public/images/`.

## Publicação e desenvolvimento

O projeto é construído com Astro 5 e pnpm. Os comandos abaixo são destinados a quem administra o código:

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
```

O fluxo de integração contínua executa a compilação de produção quando há alterações na branch de reconstrução ou em uma pull request.

A publicação de produção no Cloudflare Pages está configurada para a branch `vitrine-dos-fones-reconstrucao`. Commits nessa branch devem iniciar uma nova publicação automática.

## Transparência editorial

A Vitrine dos Fones não declara testes práticos que não tenham sido realizados e documentados. Imagens de banco de imagens são ilustrativas. Links de afiliado devem ser identificados junto à oferta.

## Projeto-base e licença

Este repositório começou como um fork do tema Blogsmith Free, de Cosmic Themes. Os avisos de licença e os créditos exigidos pela licença GPL-3.0 devem ser preservados.
