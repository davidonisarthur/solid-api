# CLAUDE.md

API no estilo GymPass, usada para praticar SOLID e Repository Pattern.
Os requisitos (RFs, RNs e RNFs) estão no `README.md`.

## Stack

- Node.js, TypeScript 7, pacote CommonJS
- Fastify 5 (HTTP) e Zod 4 (validação)
- TypeORM 1.x com PostgreSQL 16 (via Docker)
- bcryptjs (hash de senha)
- Vitest (testes), tsx (desenvolvimento), tsup (build)

## Comandos

```bash
docker compose up -d   # sobe o Postgres
npm run start:dev      # servidor em modo watch (porta 3333)
npm test               # roda os testes uma vez
npm run test:watch     # testes em modo watch
npm run build          # gera build/
npm start              # roda build/server.js
npx tsc --noEmit       # checagem de tipos
```

## Ambiente

- Copie `.env.example` para `.env`. Nunca faça commit do `.env`.
- As variáveis são validadas em `src/env/index.ts`.
- Com `NODE_ENV=dev`, o TypeORM usa `synchronize` e logs SQL.
- Não há migrations: o schema é criado pelo `synchronize`.

## Estrutura

```
src/
  app.ts                 instância do Fastify e registro das rotas
  server.ts              inicializa o AppDataSource e sobe o servidor
  env/                   validação das variáveis de ambiente
  database/
    data-source.ts       AppDataSource (TypeORM)
    entities/            User, Gym, CheckIn
  http/
    routes.ts            definição das rotas
    controllers/         lê a requisição e chama o caso de uso
  use-cases/             regras de negócio
    errors/              erros de domínio
    factories/           montam os casos de uso com suas dependências
  repositories/
    users-repository-interfaces.ts   contratos
    typeorm/                         implementações com TypeORM
```

## Arquitetura

Fluxo: rota → controller → caso de uso → repositório → banco.

- **Controller:** valida a entrada com Zod, obtém o caso de uso pela factory
  e traduz erros de domínio em status HTTP. Não contém regra de negócio.
- **Caso de uso:** classe com um método `execute`. Recebe os repositórios pelo
  construtor e depende das interfaces, nunca das implementações.
- **Factory:** `make<Nome>UseCase`, em `use-cases/factories/`. Instancia os
  repositórios concretos e devolve o caso de uso pronto.
- **Repositório:** único lugar que acessa o TypeORM.
- **Erros:** um arquivo por erro em `use-cases/errors/`, estendendo `Error`.

As interfaces ainda usam os tipos das entidades do TypeORM (`User`).

## Convenções

- Código, nomes de arquivos e mensagens de erro em inglês.
- Arquivos em `kebab-case`; classes em `PascalCase`.
- O prefixo da implementação indica a tecnologia: `TypeOrmUsersRepository`.
- O alias `@/` aponta para `src/`. Os testes já o usam; o restante do código
  ainda usa imports relativos.
- Nas entidades, colunas em `snake_case` e propriedades em `camelCase`.

## Testes

- Arquivos `*.spec.ts` ao lado do código testado.
- O alias é resolvido por `resolve.tsconfigPaths` no `vite.config.ts`.
- Regra de negócio: prefira um repositório em memória que implemente a
  interface, sem depender do banco.
- Com o TypeORM real (integração): chame `AppDataSource.initialize()` no
  `beforeAll` e `AppDataSource.destroy()` no `afterAll`, dentro do `describe`.
- O Vitest usa `NODE_ENV=test` por padrão, então o `synchronize` fica
  desligado e as tabelas precisam existir antes.
- `register.spec.ts` é um teste de integração: grava no banco do
  `DATABASE_URL` e falha na segunda execução, pois o e-mail é fixo.

## Pendências conhecidas

- `http/controllers/register.ts`: falta `return` na resposta 409, então o
  código segue e tenta responder de novo com 500.

## Git

- Branches: `feat/`, `fix/`, `refactor/`, `test/`, `chore/`, a partir de
  `develop`. A branch principal é `main`.
- Commits no padrão Conventional Commits, com escopo quando fizer sentido.
- **Não** adicionar `Co-Authored-By: Claude` nem "Generated with Claude Code"
  em commits ou pull requests.
- Commit e push somente quando solicitado.
