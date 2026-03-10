# Lunie API

API e servicos locais de um Sistema Web para controle remoto focado em automação e multimedia.

## Relacao com outros projetos

Este repositorio e a camada de servicos locais (backend + integracoes de sistema operacional).

- Front-end relacionado: `https://github.com/lucasnbertoldi/lunie-api`
- Papel do front-end: interface web consumindo a API HTTP e os eventos WebSocket deste servico.
- Papel deste projeto: expor API, WebSocket e servir o app estatico (quando a build do front estiver em `public/`).

Integracao entre os projetos:

- API REST deste projeto: `http://localhost:3000`
- WebSocket deste projeto: `http://localhost:3001`
- App estatico servido por este projeto: `http://localhost:3002`

Resumo da arquitetura:

- Front-end envia comandos/autenticacao para API e WebSocket.
- Este servico executa automacoes locais (mouse, teclado, som, serial, etc.) e retorna status para a interface.

## Tecnologias do projeto

- Node.js + TypeScript (CommonJS)
- Restify (API HTTP e servidor de arquivos estaticos)
- Socket.IO (WebSocket)
- Jest + ts-jest (testes)
- RobotJS, SerialPort, Systray e Loudness (integracoes com sistema operacional)

## Estrutura de execucao

Ao subir o projeto, sao iniciados 3 servidores:

- API HTTP em `SERVER_API_PORT` (padrao `3000`)
- WebSocket em `SERVER_WEB_SOCKET_PORT` (padrao `3001`)
- APP estatico em `SERVER_APP_PORT` (padrao `3002`)

A aplicacao usa os arquivos estaticos da pasta `public/` e configuracoes em `config/config.json`.

## Pre-requisitos

- Linux
- Node.js `14.21.3` (recomendado para este projeto)
- npm `8.x` (ex.: `8.19.4`)

Dependencias de sistema (necessarias para modulos nativos como `robotjs`):

```bash
sudo apt update
sudo apt install -y build-essential python3 make g++ libx11-dev libxtst-dev xorg-dev
```

Observacao: este projeto possui dependencias nativas (ex.: `robotjs`, `serialport`, `systray`) e precisa dessas libs de build/X11 no Linux.

## Setup inicial

1. Instale dependencias:

```bash
source ~/.nvm/nvm.sh
nvm use 14.21.3
npm install --legacy-peer-deps
```

2. Garanta o diretorio de configuracao:

```bash
mkdir -p config
```

3. Configure variaveis de ambiente (importante para path local):

```bash
export LUNIE_PATH="/home/lucas/Desenvolvimento/Projetos/lunie/lunie-api/"
export SERVER_API_PORT=3000
export SERVER_WEB_SOCKET_PORT=3001
export SERVER_APP_PORT=3002
export CONFIG_FILE="config/config.json"
```

## Rodando em desenvolvimento (sem build)

```bash
npx ts-node main.ts
```

## Rodando com build

1. Compilar:

```bash
npx tsc
```

2. Executar:

```bash
node dist/main.js
```

## Endpoints e acesso rapido

- API: `http://localhost:3000`
- WebSocket: `http://localhost:3001`
- App estatico: `http://localhost:3002`

## Observacoes importantes

- O projeto usa dependencias antigas com peer dependency estrita. Com npm moderno, prefira `npm install --legacy-peer-deps`.
- Evite Node `20+` neste projeto: o `restify` usado atualmente pode falhar no startup.
- O `nodemon.json` existe no projeto, mas nao ha script pronto no `package.json` para hot reload.
- Se quiser, voce pode adicionar script de dev depois, por exemplo com `nodemon` + `ts-node`.

## Troubleshooting

Se `npm install` falhar com erro de `robotjs` e mensagem `X11/Xutil.h: No such file or directory`:

```bash
sudo apt install -y libx11-dev libxtst-dev xorg-dev
npm install --legacy-peer-deps
```

Se `npx ts-node main.ts` falhar por modulo nativo ausente (`Cannot find module './build/Release/robotjs.node'`):

```bash
npm rebuild robotjs --build-from-source
```

Se ainda falhar, remova dependencias e reinstale no Node 14:

```bash
rm -rf node_modules
source ~/.nvm/nvm.sh
nvm use 14.21.3
npm install --legacy-peer-deps
```
