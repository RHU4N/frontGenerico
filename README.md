# Front Genérico

Frontend simples em Vue 3 com Quasar para autenticação de usuários em uma API externa. A aplicação apresenta campos de usuário e senha, envia as credenciais por Axios e exibe o token retornado pela API.

## Funcionalidades

- formulário de login;
- campo de usuário;
- campo de senha;
- estado de carregamento durante a autenticação;
- feedback de falha por alerta;
- integração com endpoint de autenticação via Axios;
- interface baseada em componentes Quasar.

## Fluxo de autenticação

```text
Usuário informa credenciais
		   ↓
LoginService.Login()
		   ↓
POST /api/v1/auth?username=...&password=...
		   ↓
API externa
		   ↓
Token exibido na interface
```

O serviço atual envia `username` e `password` como parâmetros de consulta e espera que a API retorne um objeto contendo `token`.

## Configuração da API

A URL base está definida em `src/http-common.js`:

```js
baseURL: "https://localhost:7058/";
```

O endpoint utilizado pelo `LoginService` é:

```http
POST https://localhost:7058/api/v1/auth?username=usuario&password=senha
```

Para conectar outro backend, altere a propriedade `baseURL` ou substitua-a por uma variável de ambiente do Vite, por exemplo:

```env
VITE_API_URL=https://localhost:7058/
```

Não coloque credenciais de usuários no código ou em arquivos versionados.

## Estrutura do projeto

```text
frontGenerico/
├── index.html
├── package.json
├── vite.config.js
├── vue.config.js
├── public/
└── src/
	├── App.vue                    # Tela de login
	├── main.js                    # Inicialização do Vue e Quasar
	├── http-common.js             # Cliente Axios configurado
	├── quasar-user-options.js     # Configurações do Quasar
	├── style.css
	├── assets/                    # Logo e recursos visuais
	├── components/HelloWorld.vue
	├── services/LoginService.js   # Chamada de autenticação
	└── styles/
		├── quasar.sass
		└── quasar.variables.sass
```

## Tecnologias

- Vue 3;
- Vite;
- Quasar 2;
- Axios;
- Sass;
- `@quasar/extras`.

## Requisitos

- Node.js;
- npm;
- API de autenticação em execução;
- certificado HTTPS confiável quando o backend usar `https://localhost:7058`.

## Instalação

Na raiz do projeto, instale as dependências:

```bash
npm install
```

## Como executar

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local, normalmente:

```text
http://localhost:5173
```

Abra o endereço no navegador e informe as credenciais aceitas pela API.

## Build de produção

Gere os arquivos otimizados com:

```bash
npm run build
```

Os arquivos serão criados na pasta `dist/`.

Para testar o build localmente:

```bash
npm run preview
```

## Observações

- O token retornado é apenas exibido em um alerta; não é persistido nem usado em requisições posteriores.
- Não há roteamento ou telas adicionais implementadas no estado atual.
- O estado de carregamento é ativado durante a requisição, mas o componente não possui uma etapa explícita de encerramento após a resposta.
- A chamada envia a senha na URL; em uma aplicação real, prefira enviar credenciais no corpo HTTPS da requisição.
- O arquivo `vue.config.js` contém configuração legada do Vue CLI, enquanto o projeto é executado pelo Vite.

## Objetivo

Praticar a criação de uma interface de login em Vue, o uso de componentes Quasar e a integração de um frontend com uma API por meio do Axios.
