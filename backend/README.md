# Backend — Sistema de Gestão de Associação de Pescadores

API REST para o cadastro e a gestão de associados, feita com **NestJS**, **TypeScript**, **TypeORM** e **MySQL 8.4**.

> Visão geral do sistema e roadmap completo no [README principal](../README.md).

> ⚠️ **A API ainda não tem autenticação.** Não a exponha em rede pública e use apenas dados fictícios no desenvolvimento.

## Sumário

- [Início rápido](#início-rápido)
- [Endpoints](#endpoints)
- [Regras de negócio](#regras-de-negócio)
- [Validação e erros](#validação-e-erros)
- [Banco de dados e migrations](#banco-de-dados-e-migrations)
- [Arquitetura](#arquitetura)
- [Scripts](#scripts)

## Início rápido

**Pré-requisitos:** Node.js 22+, npm, Docker e Docker Compose.

```bash
# Na raiz do projeto
cp .env.example .env
cp backend/.env.example backend/.env
docker compose up -d mysql
docker compose ps            # aguarde o MySQL ficar "healthy"

# No backend
cd backend
npm ci
npm run migration:run
npm run start:dev
```

Swagger: <http://localhost:3000/api/docs>

### Variáveis de ambiente

Exemplo de `backend/.env` para rodar o backend direto no computador:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=associacao_pescadores
```

Dentro da rede do Docker Compose, o host é `mysql` e a porta é `3306`. Nunca versione arquivos `.env`.

### Executando tudo com Docker

Na raiz do projeto:

```bash
docker compose up -d --build     # inicia e reconstrói as imagens
docker compose logs -f backend   # acompanha os logs
docker compose down              # para os serviços
```

> ⚠️ **Não use `docker compose down -v`:** a opção `-v` remove os volumes e apaga os dados do banco.

Não rode o `start:dev` junto com o container `backend` se ambos usarem a mesma porta.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/api/associados` | Cadastra associado, endereço e atividade |
| `GET` | `/api/associados` | Lista com filtros e paginação |
| `GET` | `/api/associados/:id` | Busca por ID |
| `PATCH` | `/api/associados/:id` | Atualiza parcialmente |
| `PATCH` | `/api/associados/:id/inativar` | Inativa |

Os contratos de requisição e resposta estão documentados no Swagger.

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

## Regras de negócio

### Cadastro

- **Endereço:** obrigatório, enviado como objeto aninhado em `endereco`.
- **Atividade pesqueira:** obrigatória em novos cadastros, enviada em `atividade`, com `grupoAlvoPesca` e `localPesca`.
- **CPF:** precisa ter 11 dígitos válidos e não repetidos em sequência. Duplicidades retornam `409`, inclusive em operações concorrentes.

<details>
<summary>Campos do cadastro</summary>

- **Pessoais:** nome completo, CPF, data de nascimento, sexo, estado civil, escolaridade, profissão, alfabetização, tipo de associado, nome da mãe e do pai
- **Documentos:** RG, CNH, passaporte, órgão e país emissor, PIS, NIT, NIS, PASEP, título de eleitor, zona e seção
- **Contato:** WhatsApp, telefone fixo e e-mail
- **Datas:** filiação, admissão, aposentadoria e falecimento
- **Endereço:** CEP, logradouro, número, complemento, bairro, cidade, estado e ponto de referência
- **Atividade:** grupo-alvo, ambiente, local e categoria de pesca, forma de atuação, animais de produção rural, UF, município, local e nome do ponto de pesca

</details>

### Atualização parcial

Só os campos enviados são alterados:

```json
{
  "endereco": { "cidade": "Cajari" }
}
```

Associados antigos podem retornar `"atividade": null`. Para criar a atividade via `PATCH`, envie os dois campos obrigatórios:

```json
{
  "atividade": {
    "grupoAlvoPesca": "peixes",
    "localPesca": "rio"
  }
}
```

### Inativação

O registro não é excluído: o status muda para `inativo`, preservando o histórico. Inativar um associado já inativo retorna `409`.

## Validação e erros

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

Requisições com propriedades não declaradas nos DTOs são **rejeitadas**, e os valores recebidos são convertidos para os tipos definidos.

| Código | Significado |
|---|---|
| `200` | Sucesso |
| `201` | Recurso criado |
| `400` | Dados ou parâmetros inválidos |
| `404` | Registro não encontrado |
| `409` | CPF duplicado ou associado já inativo |

## Banco de dados e migrations

Banco: `associacao_pescadores` (MySQL 8.4).

| Entidade | Tabela | Relação com `Associado` |
|---|---|---|
| `Associado` | `associados` | — |
| `EnderecoAssociado` | `enderecos_associados` | `OneToOne`, obrigatória |
| `AtividadeAssociado` | `atividades_associados` | `OneToOne`, opcional |

As relações usam chaves estrangeiras e cascata na inserção e atualização. O banco também tem exclusão em cascata, mas a API só oferece inativação.

O schema é alterado somente por migrations (`synchronize: false`):

| Comando | Ação |
|---|---|
| `npm run migration:generate -- src/database/migrations/Nome` | Gera uma migration |
| `npm run migration:run` | Executa as pendentes |
| `npm run migration:show` | Mostra o estado |
| `npm run migration:revert` | Reverte a última |

## Arquitetura

```text
Controller → Service → Repository → Database
```

- **Controller:** recebe as requisições, valida parâmetros e encaminha as operações.
- **Service:** regras de negócio e tratamento de exceções.
- **Repository:** consultas e persistência.

```text
src/
├── associados/
│   ├── dto/            # entrada, filtros e respostas
│   ├── entities/       # associado, endereço e atividade
│   ├── enums/          # valores permitidos
│   ├── repositories/
│   └── associados.{controller,module,service}.ts
├── common/validators/  # validação de CPF
├── database/           # módulo, data source e migrations
├── app.module.ts
└── main.ts
```

## Scripts

| Comando | Ação |
|---|---|
| `npm run start:dev` | Desenvolvimento |
| `npm run build` | Build |
| `npm run start:prod` | Executa o build de produção |
| `npm run test` | Testes unitários |
| `npm run test:e2e` | Testes end-to-end |
| `npm run test:cov` | Cobertura |

> A cobertura automatizada das funcionalidades ainda está pendente.

Antes de enviar alterações, rode o build e mantenha o Swagger atualizado.

## Próximas implementações

Autenticação e autorização, mensalidades (incluindo pagamentos parciais e atrasos), dashboard e histórico de alterações cadastrais. Associados inativos não devem receber novas mensalidades.