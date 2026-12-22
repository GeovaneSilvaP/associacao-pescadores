# Sistema de Gestão para Associação de Pescadores

Sistema web desenvolvido para modernizar e facilitar a administração de uma associação de pescadores, centralizando o cadastro de associados, o controle de mensalidades, pagamentos e informações administrativas.

O projeto está sendo desenvolvido como um MVP, com foco em organização, segurança, manutenção e boas práticas de desenvolvimento Full Stack.

## Status do projeto

<escape>🚧</escape> Em desenvolvimento.

Atualmente, estamos estruturando a infraestrutura, o backend e o ambiente de desenvolvimento. As funcionalidades de negócio serão implementadas gradualmente.

## Tecnologias

### Backend
- [Node.js](https://nodejs.org/)
- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [TypeORM](https://typeorm.io/)
- [MySQL 8.4](https://www.mysql.com/)
- JWT para autenticação
- Bcrypt para hash de senhas
- Class Validator e Class Transformer para validação
- Swagger para documentação da API

### Frontend
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- React Router DOM
- Axios
- React Hook Form
- Zod
- Recharts
- Lucide React

### Infraestrutura e ferramentas
- Docker
- Docker Compose
- Git e GitHub
- MySQL Workbench / DBeaver

## Arquitetura

O backend seguirá o padrão Layered Architecture (Arquitetura em Camadas), separando as responsabilidades da aplicação:

```text
Controller → Service → Repository → Database
```

- **Controller:** recebe as requisições HTTP e retorna as respostas.
- **Service:** concentra as regras de negócio.
- **Repository:** gerencia o acesso e a persistência dos dados.
- **Database:** armazena as informações da aplicação.

O projeto também utilizará DTOs, validações, migrations e módulos independentes no NestJS.

## Funcionalidades

### Gestão de associados
- [ ] Cadastro de associados.
- [ ] Listagem e consulta de associados.
- [ ] Atualização cadastral.
- [ ] Pesquisa por nome e CPF.
- [ ] Filtros por situação.
- [ ] Inativação de associados.
- [ ] Histórico de alterações cadastrais.

### Gestão de mensalidades
- [ ] Geração de mensalidades.
- [ ] Consulta por associado e competência.
- [ ] Controle de mensalidades pendentes.
- [ ] Identificação de mensalidades atrasadas.
- [ ] Controle de pagamentos parciais.
- [ ] Histórico financeiro.

### Pagamentos
- [ ] Registro de pagamentos.
- [ ] Consulta de pagamentos.
- [ ] Cálculo de saldo restante.
- [ ] Identificação da forma de pagamento.

### Autenticação e usuários
- [ ] Login administrativo.
- [ ] Autenticação JWT.
- [ ] Gerenciamento de usuários.
- [ ] Controle de permissões.
- [ ] Proteção de rotas.

### Dashboard
- [ ] Total de associados.
- [ ] Associados ativos e inativos.
- [ ] Novos associados no mês.
- [ ] Mensalidades pagas, pendentes e atrasadas.
- [ ] Total arrecadado.
- [ ] Gráficos administrativos.

## Banco de dados

Banco planejado: `associacao_pescadores`.

Tabelas previstas:

| Tabela | Responsabilidade |
|---|---|
| `associados` | Dados cadastrais dos associados |
| `mensalidades` | Competências, valores e vencimentos |
| `pagamentos` | Registro dos pagamentos realizados |
| `usuarios` | Usuários administrativos |
| `historico_associados` | Histórico de alterações cadastrais |

### Principais regras de negócio

- Cada associado deverá possuir um CPF único.
- Associados inativos não deverão receber novas mensalidades automaticamente.
- Um associado não poderá possuir duas mensalidades para a mesma competência.
- Uma mensalidade poderá receber pagamentos parciais.
- O sistema deverá calcular o saldo restante de cada mensalidade.
- Os registros financeiros e históricos deverão ser preservados.

A estrutura será controlada por migrations do TypeORM, mantendo `synchronize: false`.

## Estrutura do projeto

```text
associacao-pescadores/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── usuarios/
│   │   │   ├── associados/
│   │   │   ├── mensalidades/
│   │   │   ├── pagamentos/
│   │   │   ├── dashboard/
│   │   │   └── historico/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── contexts/
│   │   ├── types/
│   │   └── utils/
│   └── Dockerfile
│
├── docker-compose.yml
├── .env
├── .env.example
├── .gitignore
└── README.md
```

A estrutura poderá evoluir conforme os módulos forem implementados.

## Docker e ambiente de desenvolvimento

A aplicação está planejada para executar três serviços independentes:

| Serviço | Porta no computador |
|---|---:|
| Frontend | 5173 |
| Backend | 3000 |
| MySQL | 3307 |

O MySQL utilizará a porta interna 3306. O mapeamento externo para 3307 evita conflitos com instalações locais de MySQL ou MariaDB.

O Docker Compose utilizará volumes persistentes para armazenar os dados do banco e facilitar o desenvolvimento.

### Executar o projeto

Após a configuração do Docker Compose:

```bash
docker compose config
docker compose build
docker compose up -d
```

Consultar os containers:

```bash
docker compose ps
```

Consultar logs:

```bash
docker compose logs -f
```

Parar os containers sem remover os dados:

```bash
docker compose down
```

## Estratégia de branches

O projeto utiliza Git Flow simplificado.

| Branch | Finalidade |
|---|---|
| `main` | Versões estáveis do projeto |
| `develop` | Integração das funcionalidades |
| `feature/*` | Desenvolvimento de funcionalidades específicas |

Exemplos de branches:

```text
main
develop
├── feature/docker-setup
├── feature/associados
├── feature/mensalidades
├── feature/pagamentos
├── feature/auth
└── feature/dashboard
```

### Fluxo de desenvolvimento

1. Criar uma branch `feature/*` a partir de `develop`.
2. Desenvolver a funcionalidade.
3. Realizar testes e validações.
4. Abrir Pull Request para `develop`.
5. Integrar as funcionalidades.
6. Quando a versão estiver estável, integrar `develop` em `main`.

## Progresso do desenvolvimento

### Etapas iniciadas ou preparadas
- [x] Definição do objetivo e escopo inicial do MVP.
- [x] Escolha das tecnologias do backend.
- [x] Criação inicial do projeto NestJS.
- [x] Instalação das dependências principais do backend.
- [x] Definição da arquitetura em camadas.
- [x] Definição da utilização de MySQL e TypeORM.
- [x] Planejamento da configuração do banco e variáveis de ambiente.
- [x] Definição da estrutura inicial do frontend.
- [x] Planejamento dos Dockerfiles.
- [x] Planejamento do Docker Compose.

### Próximas etapas
- [ ] Finalizar e validar o Docker Compose.
- [ ] Validar a conexão entre NestJS e MySQL.
- [ ] Configurar migrations do TypeORM.
- [ ] Implementar o módulo de associados.
- [ ] Implementar o módulo de mensalidades.
- [ ] Implementar o módulo de pagamentos.
- [ ] Implementar autenticação e autorização.
- [ ] Implementar dashboard.
- [ ] Desenvolver as telas e integrar o frontend.
- [ ] Implementar testes automatizados.

> Os itens marcados como planejados ainda precisam ser implementados e validados no ambiente de desenvolvimento.

## Convenção de commits

Utilizaremos mensagens de commit padronizadas, seguindo uma convenção baseada em Conventional Commits:

```text
feat: adiciona cadastro de associados
fix: corrige validação de CPF
refactor: reorganiza camada de serviços
docs: atualiza documentação do projeto
test: adiciona testes do módulo de associados
chore: configura Docker Compose
```

## Segurança

- Arquivos `.env` não devem ser enviados ao GitHub.
- Credenciais e senhas reais não devem ser incluídas no código.
- Utilizar `.env.example` para documentar as variáveis necessárias.
- Senhas de usuários devem ser armazenadas com hash seguro.
- Endpoints privados deverão exigir autenticação e autorização.

## Objetivo final

Entregar um sistema web administrativo completo, seguro e organizado para uma associação de pescadores, facilitando a gestão dos associados e o controle financeiro da instituição.

---

**Projeto em desenvolvimento.**

As informações deste README serão atualizadas conforme novas funcionalidades, configurações e melhorias forem implementadas.