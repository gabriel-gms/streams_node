# Streams

Este projeto demonstra o conceito de **streams** no Node.js — processamento de dados em pedaços ao longo do tempo, sem precisar carregar arquivos ou listas inteiras na memória.

## O que o código faz

O arquivo [`streams.js`](./streams.js) contém duas classes:

- **`OneToHundredStream`** — uma stream de leitura (`Readable`) que emite números de 1 a 100, com intervalo de 1 segundo entre cada número.
- **`MultiplayByTenStream`** — uma stream de escrita (`Writable`) que recebe cada número, converte para inteiro, multiplica por 10 e exibe o resultado no console.

As duas streams são conectadas através do método `.pipe()`:

```
OneToHundredStream → pipe → MultiplayByTenStream
```

## Como executar

```bash
npm run dev
```

O comando usa a flag `--watch` do Node para reiniciar automaticamente ao detectar alterações no arquivo.
