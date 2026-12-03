# Consolidação · Igreja M+UP

App web (PWA) para controlar a consolidação: quem aceitou Jesus, aulas da semana, acompanhamento por Rede, Unidade e consolidador.

- Sem servidor e sem conta. Os dados ficam no navegador (IndexedDB) do aparelho.
- Todo o texto está em português do Brasil. Os pequenos grupos sempre se chamam **Unidade**.

## Rodar local

```sh
npm start   # http://localhost:8080
npm test
```

## Publicar e mudar de endereço

É um site estático: basta servir esta pasta em qualquer endereço (GitHub Pages, subdomínio, etc.). Todos os caminhos são relativos (`./`), então funciona em qualquer subpasta ou subdomínio sem mexer em nada. O manifesto PWA usa `start_url` e `scope` `./`.

Os dados ficam presos ao endereço do site. Ao mudar de domínio: no endereço antigo vá em **Mais › Backup › Baixar backup**, abra o endereço novo, **Mais › Backup › Escolher arquivo de backup › Substituir tudo**.
