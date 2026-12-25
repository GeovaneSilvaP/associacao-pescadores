# Sistema de Gestão de Associação de Pescadores

Sistema web para gerenciamento administrativo de uma associação de pescadores, desenvolvido para centralizar o cadastro de associados, o controle de mensalidades e as atividades administrativas.

**Status:** Em desenvolvimento — MVP.

---

## 1. Objetivo do projeto

O objetivo é desenvolver um sistema de gestão que permita à administração da associação controlar seus associados, mensalidades e informações administrativas em um único ambiente.

O MVP está sendo desenvolvido por etapas, começando pelo backend e pela estrutura do banco de dados.

### Funcionalidades previstas

- Cadastro e gerenciamento de associados.
- Consulta e pesquisa de associados.
- Controle de mensalidades.
- Registro de pagamentos.
- Identificação de mensalidades pendentes e atrasadas.
- Autenticação e autorização de usuários.
- Dashboard administrativo.
- Interface web para utilização do sistema.

---

## 2. Tecnologias utilizadas

### Backend

- Node.js 22+
- NestJS
- TypeScript
- TypeORM
- MySQL 8.4
- class-validator
- class-transformer
- Swagger / OpenAPI

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Infraestrutura

- Docker
- Docker Compose
- MySQL 8.4

### Ferramentas de desenvolvimento

- Git e GitHub
- DBeaver ou MySQL Workbench
- Postman
- Visual Studio Code ou outro editor de código

---

## 3. Arquitetura do projeto

O backend utiliza uma arquitetura em camadas, separando as responsabilidades da aplicação.

```text
Controller → Service → Repository → Database
```

### Responsabilidades

- **Controller:** recebe as requisições HTTP, encaminha os dados e retorna as respostas.
- **Service:** concentra as regras de negócio e coordena as operações.
- **Repository:** realiza as operações de consulta e persistência no banco.
- **DTOs:** definem e validam os dados recebidos e documentam os dados retornados pela API.
- **Entities:** representam as tabelas e os relacionamentos do banco de dados.
- **Enums:** definem valores permitidos para propriedades específicas.
- **Validators:** implementam validações personalizadas, como a validação de CPF.
- **Migrations:** controlam a evolução da estrutura do banco de dados.

### Estrutura atual do backend

```text
backend/
└── src/
    ├── app.module.ts
    │
    ├── associados/
    │   ├── associados.controller.ts
    │   ├── associados.module.ts
    │   ├── associados.service.ts
    │   │
    │   ├── dto/
    │   │   ├── associado-response.dto.ts
    │   │   ├── create-associado.dto.ts
    │   │   ├── create-endereco-associado.dto.ts
    │   │   ├── endereco-associado-response.dto.ts
    │   │   ├── filter-associado.dto.ts
    │   │   ├── update-associado.dto.ts
    │   │   └── update-endereco-associado.dto.ts
    │   │
    │   ├── entities/
    │   │   ├── associado.entity.ts
    │   │   └── endereco-associado.entity.ts
    │   │
    │   ├── enums/
    │   │   ├── alfabetizacao.enum.ts
    │   │   ├── estado-civil.enum.ts
    │   │   ├── sexo.enum.ts
    │   │   ├── status-associado.enum.ts
    │   │   └── tipo-associado.enum.ts
    │   │
    │   └── repositories/
    │       └── associados.repository.ts
    │
    ├── common/
    │   └── validators/
    │       └── is-cpf.validator.ts
    │
    └── database/
        ├── database.module.ts
        ├── data-source.ts
        └── migrations/
            └── 1798062312700-CreateAssociados.ts
```

---

## 4. Funcionalidades implementadas

### 4.1. Módulo de associados

O módulo de associados é a primeira funcionalidade principal do sistema.

Atualmente, permite:

- Cadastrar associados.
- Consultar um associado pelo ID.
- Listar associados.
- Filtrar associados por nome, CPF e status.
- Atualizar parcialmente os dados cadastrais.
- Atualizar parcialmente o endereço.
- Inativar associados.

### 4.2. Cadastro de associados

O cadastro contempla informações pessoais, documentos, dados de contato e endereço residencial.

Principais campos:

- Nome completo.
- CPF.
- Data de nascimento.
- Sexo.
- Estado civil.
- Escolaridade.
- Profissão.
- Nome da mãe e do pai.
- RG, CNH e passaporte.
- PIS, NIT, NIS e PASEP.
- Título de eleitor.
- WhatsApp e telefone fixo.
- E-mail.
- Endereço residencial.

O endereço é obrigatório no cadastro.

### 4.3. Validação de CPF

Foi implementado um validador personalizado utilizando `class-validator`.

O validador:

- Verifica se o CPF possui 11 dígitos.
- Rejeita sequências de números repetidos.
- Calcula e verifica os dígitos verificadores.

Também existe uma proteção contra CPF duplicado.

A duplicidade é verificada antes da persistência e conflitos de unicidade retornados pelo MySQL são tratados para evitar problemas em operações concorrentes.

**Resposta esperada para CPF duplicado:** HTTP 409 Conflict.

### 4.4. Atualização parcial

A atualização utiliza `PATCH`, permitindo modificar somente os campos enviados.

O endereço também aceita atualizações parciais.

Exemplo:

```json
{
  "endereco": {
    "cidade": "Cajari"
  }
}
```

Nesse caso, somente a cidade é atualizada, preservando os demais dados do endereço.

### 4.5. Inativação de associados

A inativação não exclui fisicamente o registro do banco.

O sistema altera o status do associado:

- `ativo`
- `inativo`

Se o associado já estiver inativo, uma nova tentativa de inativação retorna HTTP 409 Conflict.

Essa abordagem preserva o histórico cadastral.

### 4.6. Filtros e paginação

A listagem aceita os seguintes parâmetros:

| Parâmetro | Descrição |
|---|---|
| `nome` | Busca parcial pelo nome |
| `cpf` | Filtra pelo CPF |
| `status` | Filtra por ativo ou inativo |
| `pagina` | Número da página |
| `limite` | Quantidade de registros por página |

Valores padrão:

- `pagina`: 1.
- `limite`: 10.
- Limite máximo: 100 registros por página.

A resposta da listagem contém:

- `dados`
- `total`
- `pagina`
- `limite`
- `totalPaginas`
- `temPaginaAnterior`
- `temProximaPagina`

---

## 5. Endpoints da API

Prefixo global:

```text
/api
```

### Associados

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/associados` | Cadastrar associado |
| GET | `/api/associados` | Listar associados |
| GET | `/api/associados/:id` | Buscar associado por ID |
| PATCH | `/api/associados/:id` | Atualizar associado |
| PATCH | `/api/associados/:id/inativar` | Inativar associado |

### Exemplos de utilização

Cadastrar associado:

```http
POST /api/associados
```

Listar associados:

```http
GET /api/associados
```

Filtrar por nome e status:

```http
GET /api/associados?nome=João&status=ativo
```

Filtrar por CPF:

```http
GET /api/associados?cpf=52998224725
```

Paginação:

```http
GET /api/associados?pagina=1&limite=10
```

Consultar por ID:

```http
GET /api/associados/1
```

Atualizar:

```http
PATCH /api/associados/1
```

Inativar:

```http
PATCH /api/associados/1/inativar
```

---

## 6. Validação e tratamento de requisições

O backend utiliza `ValidationPipe` global com as seguintes configurações:

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

Essas configurações permitem:

- Remover propriedades não declaradas nos DTOs.
- Rejeitar propriedades não permitidas.
- Transformar os valores recebidos de acordo com os tipos definidos nos DTOs.

Bibliotecas utilizadas:

- `class-validator`
- `class-transformer`

### Principais respostas HTTP

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Recurso criado |
| 400 | Dados ou parâmetros inválidos |
| 404 | Registro não encontrado |
| 409 | Conflito de dados ou operação não permitida |

---

## 7. Documentação da API — Swagger

A documentação da API utiliza Swagger com OpenAPI.

O acesso local é:

```text
http://localhost:3000/api/docs
```

A documentação contempla:

- Agrupamento dos endpoints.
- Descrição das operações.
- Parâmetros de rota.
- Parâmetros de consulta.
- DTOs de requisição.
- Exemplos de dados.
- Códigos e descrições de respostas.
- Modelos de resposta.

Os DTOs de resposta já foram criados e estão sendo integrados gradualmente aos endpoints.

---

## 8. Banco de dados

Banco utilizado:

```text
associacao_pescadores
```

### Configuração

| Configuração | Valor |
|---|---|
| Banco | MySQL 8.4 |
| Host no Docker | `mysql` |
| Porta no Docker | `3306` |
| Host local | `127.0.0.1` |
| Porta local publicada | `3307` |

### Tabelas

| Tabela | Responsabilidade |
|---|---|
| `associados` | Armazena os dados cadastrais dos associados |
| `enderecos_associados` | Armazena o endereço de cada associado |
| `migrations` | Registra as migrations executadas pelo TypeORM |

### Relacionamento

O relacionamento entre associados e endereços é de um para um (OneToOne).

```text
associados
    |
    | 1:1
    |
enderecos_associados
```

A tabela `enderecos_associados` possui uma chave estrangeira `associado_id`, que referencia `associados.id`.

O endereço é persistido em conjunto com o associado por meio de operações em cascata de inserção e atualização.

### Migrations

O projeto utiliza migrations do TypeORM.

Migration inicial:

```text
1798062312700-CreateAssociados.ts
```

A configuração utiliza:

```typescript
synchronize: false
```

As alterações estruturais do banco devem ser realizadas por migrations, evitando alterações automáticas e não controladas no schema.

---

## 9. Docker e infraestrutura

O projeto utiliza Docker Compose para organizar os serviços.

Serviços previstos na configuração:

- `mysql`
- `backend`
- `frontend`

Containers:

- `associacao_mysql`
- `associacao_backend`
- `associacao_frontend`

O banco utiliza volume persistente:

```text
mysql_data
```

Isso permite preservar os dados mesmo quando os containers são recriados.

**Importante:** não utilize `docker compose down -v` para desligar o projeto, pois essa opção remove os volumes e pode apagar os dados persistidos do banco.

---

## 10. Requisitos para executar o projeto

Instale previamente:

- Git.
- Node.js 22 ou superior.
- npm.
- Docker.
- Docker Compose.

Um cliente MySQL, como DBeaver ou MySQL Workbench, é opcional.

---

## 11. Como obter o projeto em outro computador

Clone o repositório:

```bash
git clone https://github.com/GeovaneSilvaP/associacao-pescadores.git
```

Entre na pasta:

```bash
cd associacao-pescadores
```

Confira as branches disponíveis:

```bash
git branch -a
```

Para continuar o desenvolvimento do módulo de associados:

```bash
git checkout feature/associados
git pull origin feature/associados
```

---

## 12. Configuração das variáveis de ambiente

O projeto utiliza arquivos de ambiente para armazenar configurações locais e credenciais.

Crie os arquivos a partir dos modelos:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

Preencha os arquivos com as configurações correspondentes ao ambiente local.

**Nunca versione arquivos `.env` ou compartilhe senhas e chaves secretas.**

Os arquivos `.env.example` devem conter apenas nomes de variáveis e valores fictícios ou não sensíveis.

### Diferença entre as conexões

Quando o backend é executado dentro do Docker Compose, ele acessa o banco pelo nome do serviço:

```text
Host: mysql
Porta: 3306
```

Quando as migrations são executadas diretamente no computador, utilizando o ambiente local do backend:

```text
Host: 127.0.0.1
Porta: 3307
```

O banco utilizado nos dois casos é:

```text
associacao_pescadores
```

As credenciais devem corresponder às configurações definidas no ambiente.

---

## 13. Instalação das dependências

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm ci
```

O comando `npm ci` utiliza o `package-lock.json` para instalar as versões registradas no projeto.

---

## 14. Inicialização do banco de dados

Na raiz do projeto, execute:

```bash
docker compose up -d mysql
```

Confira os containers:

```bash
docker compose ps
```

Aguarde até que o MySQL esteja saudável.

### Executar as migrations

Depois de configurar `backend/.env` para a conexão local com o MySQL:

```bash
cd backend
npm run migration:run
```

Para verificar as migrations:

```bash
npm run migration:show
```

---

## 15. Executar a aplicação

Na raiz do projeto:

```bash
docker compose up -d --build
```

Confira os serviços:

```bash
docker compose ps
```

### Acompanhar os logs

Todos os serviços:

```bash
docker compose logs -f
```

Somente backend:

```bash
docker compose logs -f backend
```

Somente frontend:

```bash
docker compose logs -f frontend
```

As portas publicadas e os endereços de acesso podem ser conferidos com:

```bash
docker compose ps
```

### Executar o backend localmente

Também é possível executar o backend diretamente no computador, utilizando o banco iniciado pelo Docker.

Entre na pasta:

```bash
cd backend
```

Instale as dependências, caso ainda não tenha feito:

```bash
npm ci
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run start:dev
```

Nesse modo, a configuração local deve utilizar `127.0.0.1:3307` para acessar o MySQL publicado pelo Docker.

Evite iniciar simultaneamente o backend local e o container backend se ambos estiverem configurados para utilizar a mesma porta HTTP.

---

## 16. Comandos úteis do backend

Execute os comandos dentro da pasta `backend`.

### Desenvolvimento

```bash
npm run start:dev
```

### Build

```bash
npm run build
```

### Migrations

Gerar uma migration:

```bash
npm run migration:generate -- src/database/migrations/NomeDaMigration
```

Executar migrations pendentes:

```bash
npm run migration:run
```

Verificar migrations:

```bash
npm run migration:show
```

Reverter a última migration:

```bash
npm run migration:revert
```

### TypeORM

Executar o CLI local:

```bash
npm run typeorm -- version
```

---

## 17. Git e organização das branches

O projeto utiliza um fluxo de desenvolvimento baseado em branches.

```text
main
 └── develop
       └── feature/nome-da-funcionalidade
```

### Branches

- `main`: versão estável do projeto.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de funcionalidades específicas.

Branch atual de desenvolvimento:

```text
feature/associados
```

### Padrão de commits

O projeto utiliza Conventional Commits.

Exemplos:

```text
feat: adiciona nova funcionalidade
fix: corrige um problema
docs: atualiza documentação
refactor: refatora código
chore: configura ferramentas ou dependências
test: adiciona testes
```

### Exemplo de criação de branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/nome-da-funcionalidade
```

---

## 18. Funcionalidades e andamento do MVP

### Backend

- [x] Estrutura inicial do NestJS.
- [x] Configuração do TypeORM.
- [x] Configuração do MySQL 8.4.
- [x] Configuração do Docker Compose.
- [x] Entidade de associados.
- [x] Entidade de endereços.
- [x] Relacionamento OneToOne.
- [x] Migration inicial de associados.
- [x] Cadastro de associados.
- [x] Consulta por ID.
- [x] Listagem de associados.
- [x] Filtros por nome, CPF e status.
- [x] Paginação.
- [x] Atualização parcial de associados.
- [x] Atualização parcial de endereços.
- [x] Inativação de associados.
- [x] Validação personalizada de CPF.
- [x] Tratamento de CPF duplicado.
- [x] Validação global de DTOs.
- [x] Documentação inicial com Swagger.
- [x] DTOs de resposta.
- [ ] Finalizar documentação dos modelos de resposta em todos os endpoints.
- [ ] Testes automatizados.

### Mensalidades

- [ ] Entidade de mensalidades.
- [ ] Geração de mensalidades por competência.
- [ ] Controle de vencimento.
- [ ] Registro de pagamentos.
- [ ] Pagamentos parciais.
- [ ] Cálculo de saldo pendente.
- [ ] Histórico de pagamentos.
- [ ] Identificação de mensalidades atrasadas.

### Autenticação e autorização

- [ ] Cadastro de usuários administrativos.
- [ ] Autenticação com JWT.
- [ ] Hash de senhas com bcrypt.
- [ ] Controle de permissões.
- [ ] Proteção das rotas administrativas.

### Dashboard

- [ ] Resumo de associados ativos e inativos.
- [ ] Novos associados.
- [ ] Resumo financeiro.
- [ ] Mensalidades pendentes e atrasadas.

### Frontend

- [ ] Estrutura inicial do React.
- [ ] Configuração do Vite.
- [ ] Configuração do Tailwind CSS.
- [ ] Integração com a API.
- [ ] Tela de autenticação.
- [ ] Dashboard administrativo.
- [ ] Cadastro de associados.
- [ ] Listagem e pesquisa de associados.
- [ ] Gerenciamento de mensalidades.

---

## 19. Observações importantes

- Não habilitar `synchronize: true` em ambientes compartilhados ou de produção.
- Utilizar migrations para alterações no banco.
- Não versionar arquivos `.env`, credenciais ou senhas.
- Não remover volumes Docker sem antes realizar backup.
- Preservar o histórico dos associados por meio da inativação.
- Associados inativos não devem receber novas mensalidades automaticamente.
- Após clonar o projeto em outra máquina, conferir os arquivos `.env.example` e preencher as configurações locais.
- Executar o build após alterações importantes no backend.
- Manter a documentação Swagger atualizada conforme novos endpoints forem implementados.

---

## 20. Repositório

[GitHub — associacao-pescadores](https://github.com/GeovaneSilvaP/associacao-pescadores)
