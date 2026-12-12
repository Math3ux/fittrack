# FitTrack — Frontend Web (React + TypeScript + Material UI)

Interface Single Page Application (SPA) do sistema **FitTrack — Gestão de Academia**, desenvolvida em **React 19** e **TypeScript**, integrada à API RESTful Spring Boot com autenticação **JWT**, proteção de rotas privadas, gerenciamento reativo de cache e **exportação protegida de dados em CSV**.

* **Repositório Backend:** [Math3ux/fittrack-api](https://github.com/Math3ux/fittrack-api)

---

## Tecnologias Utilizadas

* **React 19** & **TypeScript**
* **Vite** (Build tool e servidor de desenvolvimento)
* **Material UI (MUI)** & **MUI Icons** (Componentes visuais e estilização responsiva)
* **React Router DOM** (Navegação declarativa e proteção de rotas via `RotaPrivada`)
* **Axios** (Cliente HTTP com Request/Response Interceptors para injeção de `Bearer Token` e tratamento de erros `401`)
* **TanStack React Query** (Cache, sincronização e invalidação automática após mutações CRUD)
* **Zustand** (Gerenciamento de estado global da sessão JWT e notificações `Snackbar`)
* **Yup** (Validação de esquemas nos formulários de login e cadastro/edição)
* **Docker & Nginx** (Build multi-stage e servidor estático para produção)

---

## Estrutura do Projeto

```text
fittrack/
├── src/
│   ├── components/
│   │   └── NotificacaoGlobal.tsx   # Snackbar/Alert global conectado ao Zustand
│   ├── hooks/
│   │   └── useAlunos.ts            # Hook React Query para listagem de alunos
│   ├── pages/
│   │   ├── FormularioAluno.tsx     # Formulário híbrido (Create POST / Update PUT) com Yup
│   │   ├── ListaAlunos.tsx         # Tabela MUI, exclusão, exportação CSV e logout seguro
│   │   └── Login.tsx               # Tela de autenticação JWT com validação Yup
│   ├── routes/
│   │   └── RotaPrivada.tsx         # Guard de autenticação para rotas protegidas
│   ├── services/
│   │   └── api.ts                  # Instância Axios com Interceptors JWT
│   ├── store/
│   │   └── useAppStore.ts          # Store Zustand (token, usuário e notificações)
│   ├── App.tsx                     # Definição de rotas públicas e privadas
│   └── main.tsx                    # Ponto de entrada e QueryClientProvider
├── .env.example
├── Dockerfile
├── nginx.conf
└── package.json
```

---

## Funcionalidades Implementadas

* **Autenticação JWT & Rotas Privadas:** Redirecionamento automático para `/login` caso não exista token válido na sessão.
* **CRUD Completo de Alunos:** Listagem (`GET`), cadastro (`POST`), edição (`PUT`) e exclusão com confirmação (`DELETE`), com atualização automática da tabela via React Query.
* **Exportação de Dados Protegida (`GET /alunos/export`):** Download direto do arquivo `alunos_fittrack.csv` enviando o token JWT no cabeçalho `Authorization`.
* **Logout Seguro:** Aciona `POST /api/auth/logout` para revogar o token na blacklist do servidor antes de limpar os dados da sessão local.

---

## Como Executar Localmente

### Pré-requisitos
* **Node.js 20+** e **npm**
* Backend **[fittrack-api](https://github.com/Math3ux/fittrack-api)** em execução na porta `8080`

### Passo a passo
```bash
# 1. Clone o repositório
git clone https://github.com/Math3ux/fittrack.git
cd fittrack

# 2. Configure a variável de ambiente
cp .env.example .env
# Verifique se o .env contém: VITE_API_URL=http://localhost:8080/api

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

* Acesse `http://localhost:5173` no navegador.
* **Credenciais de acesso:** usuário `admin` | senha `fittrack123`.

---

## Como Executar com Docker

Na raiz do repositório `fittrack`:

```bash
# 1. Construir a imagem passando a URL da API
docker build --build-arg VITE_API_URL=http://localhost:8080/api -t fittrack-web .

# 2. Executar o container na porta 3000
docker run -d -p 3000:80 --name fittrack-web fittrack-web
```

* Acesse `http://localhost:3000` no navegador.