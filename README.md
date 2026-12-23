# Sistema de Gestão de Associação de Pescadores

Sistema web para gerenciamento administrativo de uma associação de pescadores, desenvolvido para centralizar o cadastro de associados, o controle de mensalidades e as atividades administrativas.

**Status:** Em desenvolvimento — MVP.

## Tecnologias

### Backend

- Node.js
- NestJS
- TypeScript
- TypeORM
- MySQL 8.4
- Docker

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Infraestrutura

- Docker
- Docker Compose
- MySQL

## Funcionalidades planejadas

- [x] Estrutura inicial do backend.
- [x] Configuração do banco de dados MySQL.
- [x] Configuração do Docker Compose.
- [x] Entidades iniciais de associados e endereços.
- [x] Migration inicial de associados.
- [ ] CRUD de associados.
- [ ] Pesquisa e filtros de associados.
- [ ] Inativação de associados.
- [ ] Controle de mensalidades.
- [ ] Registro de pagamentos.
- [ ] Autenticação e autorização.
- [ ] Dashboard administrativo.
- [ ] Interface frontend.

## Arquitetura do projeto

O backend utiliza uma organização em camadas:

```text
Controller → Service → Repository → Database
```

Responsabilidades:

- **Controller:** recebe as requisições HTTP e retorna as respostas.
- **Service:** concentra as regras de negócio.
- **Repository:** realiza as operações de persistência.
- **DTOs:** validam e definem os dados recebidos pela API.
- **Entities:** representam as tabelas do banco de dados.
- **Migrations:** controlam a evolução da estrutura do banco.

## Requisitos

Antes de executar o projeto, instale:

- Git
- Node.js 22 ou superior
- npm
- Docker
- Docker Compose

Um cliente MySQL, como DBeaver ou MySQL Workbench, é opcional para visualizar e administrar o banco.

## Como obter o projeto

Clone o repositório:

```bash
git clone https://github.com/GeovaneSilvaP/associacao-pescadores.git
```

Entre na pasta:

```bash
cd associacao-pescadores
```

## Configuração das variáveis de ambiente

O projeto utiliza arquivos de ambiente para armazenar configurações locais e credenciais.

Crie os arquivos locais a partir dos modelos:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

Preencha os arquivos com os valores correspondentes ao seu ambiente.

**Importante:** nunca envie os arquivos `.env` para o GitHub. Os arquivos `.env.example` devem conter somente nomes de variáveis e valores fictícios ou não sensíveis.

### Diferença entre as conexões

Quando a aplicação é executada pelo Docker Compose, o backend acessa o MySQL pelo nome do serviço:

```text
Host: mysql
Porta: 3306
```

Quando os comandos do TypeORM são executados diretamente no computador, a conexão utiliza a porta publicada pelo Docker:

```text
Host: 127.0.0.1
Porta: 3307
```

O banco utilizado é:

```text
associacao_pescadores
```

As credenciais devem corresponder às configurações definidas no ambiente.

## Instalação das dependências

Na raiz do backend:

```bash
cd backend
npm ci
```

O comando `npm ci` instala as dependências de acordo com o `package-lock.json`.

## Inicialização do banco de dados

Volte para a raiz do projeto:

```bash
cd ..
```

Inicie o MySQL:

```bash
docker compose up -d mysql
```

Confira se o banco está saudável:

```bash
docker compose ps
```

Depois de configurar `backend/.env` com a conexão do computador host, execute as migrations:

```bash
cd backend
npm run migration:run
```

As migrations criam e atualizam a estrutura do banco de dados sem depender de `synchronize`.

**Atenção:** não utilize `docker compose down -v` para desligar o projeto. A opção `-v` remove os volumes e pode apagar os dados persistidos do banco.

## Inicialização da aplicação

Na raiz do projeto, execute:

```bash
docker compose up -d --build
```

Confira os serviços:

```bash
docker compose ps
```

Para acompanhar os logs:

```bash
docker compose logs -f
```

Para acompanhar apenas o backend:

```bash
docker compose logs -f backend
```

Para acompanhar apenas o frontend:

```bash
docker compose logs -f frontend
```

As portas e os endereços de acesso podem ser conferidos com:

```bash
docker compose ps
```

## Comandos úteis

Executar o build do backend:

```bash
cd backend
npm run build
```

Verificar as migrations:

```bash
npm run migration:show
```

Executar migrations pendentes:

```bash
npm run migration:run
```

Reverter a última migration:

```bash
npm run migration:revert
```

Desligar os serviços sem apagar os dados:

```bash
docker compose down
```

Reiniciar os serviços:

```bash
docker compose restart
```

## Banco de dados

Nome:

```text
associacao_pescadores
```

Tabelas iniciais:

| Tabela                 | Responsabilidade                                |
| ---------------------- | ----------------------------------------------- |
| `associados`           | Armazena os dados cadastrais dos associados.    |
| `enderecos_associados` | Armazena o endereço de cada associado.          |
| `migrations`           | Registra as migrations executadas pelo TypeORM. |

O relacionamento entre associados e endereços é de um para um.

O sistema deve preservar o histórico dos associados. Portanto, a inativação deve ser feita por alteração de status, evitando a exclusão física dos registros.

## Git e organização das branches

O projeto utiliza o seguinte fluxo:

```text
main
  └── develop
        └── feature/nome-da-funcionalidade
```

Branches:

- `main`: versão estável.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de funcionalidades específicas.

Exemplo:

```bash
git checkout -b feature/associados
```

Padrão de mensagens de commit:

```text
feat: adiciona nova funcionalidade
fix: corrige um problema
docs: atualiza documentação
refactor: refatora código
chore: configura ferramentas ou dependências
```

## Observações importantes

- Não habilitar `synchronize: true` em ambientes compartilhados ou de produção.
- Utilizar migrations para alterações no banco.
- Não versionar arquivos `.env`, credenciais ou senhas.
- Não remover volumes Docker sem antes realizar backup.
- Preservar o histórico dos associados por meio da inativação.
- Após clonar o projeto em outra máquina, conferir os arquivos `.env.example` e preencher as configurações locais.

## Repositório

[GitHub — associacao-pescadores](https://github.com/GeovaneSilvaP/associacao-pescadores)
