# Sistema de Gestão de Associação de Pescadores

Sistema web desenvolvido para gerenciar as atividades administrativas de uma associação de pescadores, centralizando o cadastro de associados, o controle de mensalidades, pagamentos e informações administrativas.

O projeto está sendo desenvolvido como um MVP, priorizando organização, segurança, manutenibilidade e boas práticas de desenvolvimento.

---

## Status do projeto

**Em desenvolvimento — MVP**

### Implementado

- [x] Criação do repositório e estrutura inicial do projeto.
- [x] Configuração do backend com NestJS e TypeScript.
- [x] Configuração do frontend com React, TypeScript e Vite.
- [x] Configuração do banco de dados MySQL 8.4.
- [x] Configuração do TypeORM.
- [x] Configuração do Docker e Docker Compose.
- [x] Criação dos containers de backend, frontend e MySQL.
- [x] Configuração da rede interna entre os containers.
- [x] Configuração de volumes persistentes para o banco de dados.
- [x] Healthcheck do MySQL.
- [x] Conexão do NestJS com o MySQL.
- [x] Configuração inicial do Git e GitHub.
- [x] Organização das branches de desenvolvimento.

### Em desenvolvimento

- [ ] CRUD de associados.
- [ ] Validação dos dados cadastrais.
- [ ] Pesquisa e filtros de associados.
- [ ] Paginação.
- [ ] Histórico de alterações cadastrais.

### Planejado

- [ ] Autenticação e autorização.
- [ ] Gerenciamento de usuários.
- [ ] Controle de mensalidades.
- [ ] Registro de pagamentos.
- [ ] Pagamentos parciais.
- [ ] Controle de mensalidades atrasadas.
- [ ] Dashboard administrativo.
- [ ] Relatórios financeiros.
- [ ] Integração completa entre frontend e backend.
- [ ] Testes automatizados.
- [ ] Documentação da API.
- [ ] Preparação para produção e deploy.

---

## Tecnologias utilizadas

### Backend

- Node.js
- NestJS
- TypeScript
- TypeORM
- MySQL 8.4
- Passport
- JWT
- Bcrypt
- Class Validator
- Class Transformer
- Swagger

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hook Form
- Zod
- Recharts
- Lucide React

### Infraestrutura e ferramentas

- Docker
- Docker Compose
- Git
- GitHub
- DBeaver / MySQL Workbench

---

## Arquitetura do projeto

O backend utiliza **Layered Architecture (Arquitetura em Camadas)**, separando as responsabilidades da aplicação.

Fluxo de comunicação:

```text
Controller
    |
    v
Service
    |
    v
Repository
    |
    v
Database
```

### Responsabilidades

| Camada | Responsabilidade |
|---|---|
| Controller | Receber requisições HTTP e retornar respostas. |
| Service | Implementar regras de negócio e validações. |
| Repository | Centralizar o acesso e as operações no banco de dados. |
| Database | Armazenar e relacionar os dados da aplicação. |

Também serão utilizados DTOs para validar e padronizar os dados recebidos pela API.

---

## Estrutura do projeto

```text
Sistema_de_Gestão_de_Associação_de_Pescadores/
│
├── backend/
│   ├── src/
│   │   ├── database/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── vite.config.ts
│
├── docker-compose.yml
├── .env
├── .gitignore
└── README.md
```

A estrutura será expandida conforme os módulos forem desenvolvidos.

---

## Banco de dados

O projeto utiliza MySQL 8.4, com TypeORM como ferramenta de mapeamento objeto-relacional.

**Banco de dados:** `associacao_pescadores`

### Tabelas planejadas

| Tabela | Finalidade |
|---|---|
| associados | Cadastro e gerenciamento dos associados. |
| mensalidades | Controle das mensalidades por competência. |
| pagamentos | Registro dos pagamentos realizados. |
| usuarios | Usuários responsáveis pela administração do sistema. |
| historico_associados | Registro das alterações cadastrais. |

### Relacionamentos planejados

- Um associado pode possuir várias mensalidades.
- Uma mensalidade pode possuir vários pagamentos.
- Um usuário pode registrar vários pagamentos.
- Um associado pode possuir vários registros de histórico.

### Boas práticas de banco de dados

- Utilização de migrations para versionamento do banco.
- `synchronize: false` no TypeORM.
- CPF único por associado.
- Chaves estrangeiras para integridade referencial.
- Preservação do histórico financeiro.
- Inativação de registros em vez de exclusão definitiva quando necessário.

---

## Regras de negócio planejadas

### Associados

- CPF não pode ser duplicado.
- Campos obrigatórios devem ser validados.
- Associados poderão ser ativados ou inativados.
- A inativação não deverá excluir o histórico do associado.
- Associados inativos não receberão novas mensalidades automaticamente.

### Mensalidades

- Cada associado poderá possuir apenas uma mensalidade por competência.
- A geração das mensalidades considerará somente associados ativos.
- Cada mensalidade terá valor e data de vencimento.
- O sistema deverá identificar mensalidades pendentes, parcialmente pagas, pagas e atrasadas.

### Pagamentos

- Uma mensalidade poderá receber vários pagamentos.
- O sistema deverá calcular automaticamente o saldo restante.
- Pagamentos superiores ao saldo devido não serão permitidos.
- Cada pagamento deverá registrar valor, data, forma de pagamento e usuário responsável.

---

## Docker e ambiente de desenvolvimento

A aplicação utiliza Docker Compose para executar os três serviços principais:

| Serviço | Container | Porta |
|---|---|---|
| Backend | associacao_backend | 3000 |
| Frontend | associacao_frontend | 5173 |
| MySQL | associacao_mysql | 3307 (host) / 3306 (container) |

O MySQL utiliza volume persistente para preservar os dados mesmo quando os containers são reiniciados.

### Pré-requisitos

- Docker instalado.
- Docker Compose disponível.
- Git instalado.

### Configuração do ambiente

Clone o repositório:

```bash
git clone https://github.com/GeovaneSilvaP/associacao-pescadores.git
```

Entre na pasta:

```bash
cd associacao-pescadores
```

Crie o arquivo `.env` na raiz do projeto com as variáveis necessárias:

```env
MYSQL_ROOT_PASSWORD=sua_senha_root
MYSQL_DATABASE=associacao_pescadores
MYSQL_USER=associacao_user
MYSQL_PASSWORD=sua_senha

DB_HOST=mysql
DB_PORT=3306
DB_USERNAME=associacao_user
DB_PASSWORD=sua_senha
DB_DATABASE=associacao_pescadores

APP_PORT=3000
FRONTEND_URL=http://localhost:5173
VITE_API_URL=http://localhost:3000/api
```

Configure também as variáveis exigidas pelo backend em `backend/.env`, incluindo as credenciais de conexão com o banco e as configurações de ambiente utilizadas pela aplicação.

**Importante:** os arquivos `.env` não devem ser enviados ao GitHub. Utilize credenciais próprias no seu ambiente.

### Construir os containers

```bash
docker compose build
```

### Iniciar a aplicação

```bash
docker compose up -d
```

### Verificar os containers

```bash
docker compose ps
```

### Visualizar os logs

```bash
docker compose logs -f
```

Visualizar os logs de um serviço específico:

```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mysql
```

### Parar os containers

```bash
docker compose down
```

Não utilize `docker compose down -v` durante o desenvolvimento sem ter certeza de que deseja apagar os volumes persistentes do banco de dados.

### Acessos locais

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API: http://localhost:3000/api
- MySQL: `127.0.0.1:3307`

---

## Planejamento de desenvolvimento

O desenvolvimento será dividido em etapas para facilitar a implementação, os testes e a manutenção.

### Etapa 1 — Gerenciamento de associados

- Criar módulo de associados no NestJS.
- Criar entidade e migration.
- Criar DTOs de criação e atualização.
- Implementar Repository.
- Implementar Service e regras de negócio.
- Implementar Controller e endpoints REST.
- Implementar listagem, pesquisa e paginação.
- Implementar ativação e inativação.
- Implementar testes.

### Etapa 2 — Autenticação e usuários

- Criar módulo de usuários.
- Implementar cadastro e gerenciamento de usuários.
- Implementar login.
- Implementar autenticação JWT.
- Implementar hash de senhas com Bcrypt.
- Implementar autorização por perfil.
- Proteger rotas administrativas.

### Etapa 3 — Gerenciamento de mensalidades

- Criar entidade e migration de mensalidades.
- Implementar geração por competência.
- Considerar somente associados ativos.
- Implementar consulta por associado e competência.
- Implementar controle de vencimentos.
- Implementar atualização dos status.

### Etapa 4 — Gerenciamento de pagamentos

- Criar entidade e migration de pagamentos.
- Implementar registro de pagamentos.
- Implementar pagamentos parciais.
- Calcular saldo restante.
- Registrar forma e data de pagamento.
- Identificar mensalidades quitadas e pendentes.

### Etapa 5 — Dashboard administrativo

- Total de associados.
- Associados ativos e inativos.
- Novos associados no mês.
- Total de mensalidades pagas.
- Total de mensalidades pendentes e atrasadas.
- Arrecadação mensal.
- Gráficos e indicadores administrativos.

### Etapa 6 — Desenvolvimento do frontend

- Criar layout administrativo.
- Implementar tela de login.
- Criar navegação protegida.
- Implementar gerenciamento de associados.
- Implementar gerenciamento de mensalidades.
- Implementar gerenciamento de pagamentos.
- Implementar dashboard.
- Integrar as telas com a API.

### Etapa 7 — Testes e finalização

- Testes unitários.
- Testes de integração.
- Validação dos fluxos principais.
- Tratamento padronizado de erros.
- Revisão de segurança.
- Documentação com Swagger.
- Preparação para deploy.

---

## Estratégia de branches

O projeto utiliza uma estratégia simplificada baseada no Git Flow.

| Branch | Responsabilidade |
|---|---|
| `main` | Versão estável do projeto. |
| `develop` | Integração das funcionalidades. |
| `feature/*` | Desenvolvimento de novas funcionalidades. |
| `fix/*` | Correções específicas. |

### Fluxo de desenvolvimento

```text
main
  |
  └── develop
        |
        ├── feature/docker-setup
        ├── feature/associados
        ├── feature/autenticacao
        ├── feature/mensalidades
        ├── feature/pagamentos
        └── feature/dashboard
```

As funcionalidades serão desenvolvidas em branches próprias e posteriormente integradas à `develop`. Quando o projeto atingir uma versão estável, as alterações serão integradas à `main`.

### Padrão de commits

Serão utilizadas mensagens seguindo o padrão Conventional Commits:

```text
feat: adiciona cadastro de associados
fix: corrige validação de CPF
refactor: reorganiza camada de services
test: adiciona testes de associados
docs: atualiza documentação
chore: configura ambiente Docker
```

---

## Objetivo final

Entregar um sistema web administrativo que facilite a gestão da associação de pescadores, reduzindo controles manuais e centralizando informações cadastrais e financeiras em uma única aplicação.

O projeto também busca aplicar boas práticas de engenharia de software, arquitetura em camadas, versionamento, containerização, testes automatizados e desenvolvimento Full Stack.