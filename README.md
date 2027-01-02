# 🎣 Sistema de Gestão de Associação de Pescadores

Sistema web para a administração de uma associação de pescadores: centraliza o cadastro de associados e suas atividades pesqueiras e, futuramente, o controle de mensalidades.

**Status:** em desenvolvimento (MVP). O módulo de associados está implementado no backend, ainda sem testes automatizados.

> ⚠️ **A API ainda não tem autenticação.** Como o sistema lida com dados pessoais, não a exponha em rede pública e use apenas dados fictícios no desenvolvimento.

## Sumário

- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Funcionalidades](#funcionalidades)
- [API](#api)
- [Arquitetura](#arquitetura)
- [Banco de dados](#banco-de-dados)
- [Comandos úteis](#comandos-úteis)
- [Contribuição](#contribuição)
- [Roadmap](#roadmap)

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Backend | Node.js 22+, NestJS, TypeScript, TypeORM, class-validator, class-transformer, Swagger |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Banco e infraestrutura | MySQL 8.4, Docker, Docker Compose |

## Como executar

### Pré-requisitos

- Git
- Node.js 22 ou superior e npm
- Docker e Docker Compose

### 1. Clonar o repositório

```bash
git clone https://github.com/GeovaneSilvaP/associacao-pescadores.git
cd associacao-pescadores
git checkout feature/associados
```

### 2. Configurar o ambiente

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

Revise os valores conforme o seu ambiente. **Nunca versione arquivos `.env`**; os `.env.example` devem conter apenas valores fictícios ou não sensíveis.

| Onde o backend ou comando roda | Host do MySQL | Porta |
|---|---|---|
| Dentro do Docker Compose | `mysql` | `3306` |
| Direto no computador | `127.0.0.1` | `3307` |

### 3. Subir o banco e executar as migrations

```bash
docker compose up -d mysql
docker compose ps          # aguarde o MySQL ficar "healthy"

cd backend
npm ci
npm run migration:run      # usa a conexão local (127.0.0.1:3307)
cd ..
```

### 4. Iniciar a aplicação

```bash
docker compose up -d --build
docker compose ps          # mostra os serviços e as portas publicadas
```

Documentação interativa da API: <http://localhost:3000/api/docs>

Para rodar o backend fora do Docker, use `npm run start:dev` dentro de `backend/`. Não deixe o container `backend` ativo ao mesmo tempo se ambos usarem a mesma porta.

> ⚠️ **Não use `docker compose down -v`** para desligar o projeto: a opção `-v` remove o volume `mysql_data` e apaga os dados do banco.

## Funcionalidades

### Implementadas (associados)

- Cadastro com dados pessoais, documentos, contato, endereço e atividade pesqueira
- Consulta por ID e listagem paginada, com filtros por nome, CPF e status
- Atualização parcial (`PATCH`) de dados, endereço e atividade
- Inativação sem exclusão física, preservando o histórico
- Validação de CPF (11 dígitos, sequências repetidas e dígitos verificadores) e bloqueio de duplicidade, inclusive em operações concorrentes

### Previstas

Mensalidades e pagamentos, autenticação e autorização, dashboard administrativo e interface web.

### Regras do cadastro

- **Endereço:** obrigatório no cadastro.
- **Atividade pesqueira:** obrigatória em novos cadastros, com `grupoAlvoPesca` e `localPesca`.
- **Registros antigos:** podem não ter atividade (`atividade: null`). Para criá-la via `PATCH`, envie os dois campos obrigatórios.
- **Inativação:** altera o status para `inativo`. Inativar novamente retorna `409`.

<details>
<summary>Campos do cadastro</summary>

- **Pessoais:** nome completo, CPF, data de nascimento, sexo, estado civil, escolaridade, profissão, alfabetização, tipo de associado, nome da mãe e do pai
- **Documentos:** RG, CNH, passaporte, PIS, NIT, NIS, PASEP e título de eleitor
- **Contato:** WhatsApp, telefone fixo e e-mail
- **Endereço:** CEP, logradouro, número, complemento, bairro, cidade, estado e ponto de referência
- **Atividade:** grupo-alvo, ambiente, local e categoria de pesca, forma de atuação, animais de produção rural, UF, município, local e nome do ponto de pesca

</details>

## API

Prefixo global: `/api`

| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/api/associados` | Cadastra associado, endereço e atividade |
| `GET` | `/api/associados` | Lista associados |
| `GET` | `/api/associados/:id` | Busca por ID |
| `PATCH` | `/api/associados/:id` | Atualiza parcialmente |
| `PATCH` | `/api/associados/:id/inativar` | Inativa |

### Filtros e paginação

| Parâmetro | Descrição | Padrão |
|---|---|---|
| `nome` | Busca parcial pelo nome | — |
| `cpf` | Filtra pelo CPF | — |
| `status` | `ativo` ou `inativo` | — |
| `pagina` | Número da página | `1` |
| `limite` | Registros por página (máx. 100) | `10` |

```http
GET /api/associados?nome=João&status=ativo&pagina=1&limite=10
```

A resposta contém `dados`, `total`, `pagina`, `limite`, `totalPaginas`, `temPaginaAnterior` e `temProximaPagina`.

### Exemplo de atualização parcial

```http
PATCH /api/associados/1
Content-Type: application/json
```

```json
{
  "endereco": { "cidade": "Cajari" },
  "atividade": { "municipio": "São José de Ribamar" }
}
```

Somente os campos enviados são alterados (este exemplo considera que o associado já tem atividade cadastrada).

### Respostas HTTP

| Código | Significado |
|---|---|
| `200` | Sucesso |
| `201` | Recurso criado |
| `400` | Dados ou parâmetros inválidos |
| `404` | Registro não encontrado |
| `409` | CPF duplicado ou associado já inativo |

A validação é global (`ValidationPipe` com `whitelist`, `forbidNonWhitelisted` e `transform`): propriedades não declaradas nos DTOs fazem a requisição ser rejeitada.

## Arquitetura

```text
Controller → Service → Repository → Database
```

- **Controller:** recebe as requisições e retorna as respostas.
- **Service:** concentra as regras de negócio.
- **Repository:** consulta e persiste os dados.

```text
backend/src/
├── app.module.ts
├── main.ts
├── associados/
│   ├── associados.{controller,module,service}.ts
│   ├── dto/            # entrada, filtros e respostas
│   ├── entities/       # associado, endereço e atividade
│   ├── enums/          # valores permitidos
│   └── repositories/
├── common/validators/  # validação de CPF
└── database/           # módulo, data source e migrations
```

## Banco de dados

MySQL 8.4, banco `associacao_pescadores`.

| Tabela | Conteúdo |
|---|---|
| `associados` | Dados cadastrais |
| `enderecos_associados` | Endereço (`OneToOne`, obrigatório no cadastro) |
| `atividades_associados` | Atividade pesqueira (`OneToOne`, opcional em registros antigos) |
| `migrations` | Histórico do TypeORM |

As relações usam chaves estrangeiras e cascata na inserção e atualização. O schema é controlado só por migrations (`synchronize: false`).

## Comandos úteis

Logs, na raiz do projeto:

```bash
docker compose logs -f             # todos os serviços
docker compose logs -f backend     # apenas um serviço
```

Dentro de `backend/`:

| Comando | Ação |
|---|---|
| `npm run start:dev` | Servidor em modo de desenvolvimento |
| `npm run build` | Build |
| `npm run migration:generate -- src/database/migrations/Nome` | Gera uma migration |
| `npm run migration:run` | Executa as pendentes |
| `npm run migration:show` | Mostra o estado |
| `npm run migration:revert` | Reverte a última |

## Contribuição

Fluxo: `main` (estável) ← `develop` (integração) ← `feature/*`. Branch atual: `feature/associados`.

```bash
git checkout develop
git pull origin develop
git checkout -b feature/nome-da-funcionalidade
```

Commits seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.

Antes de enviar alterações, rode o build e mantenha o Swagger atualizado.

## Roadmap

- [x] **Base:** NestJS, TypeORM, MySQL e Docker Compose
- [x] **Associados (API):** cadastro, consulta, filtros, atualização, inativação, endereço, atividade pesqueira e Swagger
- [ ] **Testes automatizados**
- [ ] **Mensalidades:** geração por competência, vencimento, pagamentos totais e parciais, saldo, histórico e atrasos (associados inativos não recebem novas cobranças)
- [ ] **Autenticação:** usuários administrativos, JWT, bcrypt, permissões e proteção de rotas
- [ ] **Dashboard:** associados ativos, inativos e novos, resumo financeiro e pendências
- [ ] **Frontend:** estrutura React, Vite e Tailwind, integração com a API e telas
