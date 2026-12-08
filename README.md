# FIAP Vocabulary — Estudo de Inglês com BFF + OpenAI

Aplicação web e mobile desenvolvida para a disciplina de **Front-end Engineering (FIAP)** com foco em auxiliar o estudo de inglês por meio de um BFF integrado à OpenAI.

---

## Índice

- [Descrição do Projeto](#-descrição-do-projeto)
- [Funcionalidades](#-funcionalidades)
- [Stack Utilizada](#-stack-utilizada)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Como os Usuários Podem Utilizá-lo](#-como-os-usuários-podem-utilizá-lo)
- [Como Realizar o Deploy](#-como-realizar-o-deploy)
- [API / BFF Utilizado](#-api--bff-utilizado)
- [Métricas de Web Vitals (Lighthouse)](#-métricas-de-web-vitals-lighthouse)
- [Onde Encontrar Ajuda](#-onde-encontrar-ajuda)
- [Autores do Projeto](#-autores-do-projeto)

---

## Descrição do Projeto

O **FIAP Vocabulary** tem como finalidade expandir o vocabulário em inglês de estudantes e profissionais de tecnologia de forma prática e acessível.

A aplicação consome o endpoint `/vocabulary` de um BFF em Node.js integrado à OpenAI, que retorna dinamicamente uma lista de palavras no formato:

```json
[
  {
    "word": "curious",
    "description": "curioso; interessado em aprender ou descobrir algo",
    "useCase": "She is curious about different cultures."
  }
]
```

A interface organiza cada termo com definição clara e contexto real de uso, funcionando tanto no navegador (**Expo Web**) quanto em dispositivos móveis (**iOS e Android**).

---

## Funcionalidades

- **Tela inicial com destaque:** exibe o status de conexão com o BFF, um resumo do propósito do app e uma palavra em destaque clicável.
- **Lista de vocabulário:** apresenta as palavras retornadas pela API com prévia da explicação e do exemplo de uso.
- **Busca em tempo real:** filtra instantaneamente por palavra, descrição ou caso de uso.
- **Geração de novas palavras:** botão dedicado (**Novas palavras**) e *pull-to-refresh* no mobile para consultar novamente o BFF `/vocabulary`.
- **Tela de detalhes:** exibe explicação completa, exemplo de uso contextualizado e botão **Ouvir** (pronúncia em inglês via *Web Speech API* na versão web).
- **Resiliência e fallback:** tratamento de *cold start* do Render (timeout configurado para 45s), banner de erro amigável com botão de nova tentativa e palavras locais de demonstração para o usuário não ficar bloqueado offline.

---

## Stack Utilizada

- **React Native (`0.76.9`) & Expo (`~52.0.0`)** com suporte a **Expo Web** (`react-native-web` + `react-dom`)
- **TypeScript (`~5.3.3`)** com `strict: true`
- **Expo Router (`~4.0.21`)** para navegação baseada em arquivos
- **NativeWind (`^4.1.23`) & Tailwind CSS (`^3.4.17`)** para estilização responsiva
- **Axios (`^1.7.9`)** para comunicação HTTP com o BFF
- **Ionicons (`@expo/vector-icons`)** para iconografia

---

## Estrutura do Projeto

```text
app/
  _layout.tsx              # Stack raiz, Provider de vocabulário e cabeçalho
  (tabs)/
    _layout.tsx            # Navegação por abas (Início e Vocabulário)
    index.tsx              # Tela inicial com palavra em destaque
    words.tsx              # Lista de palavras, filtro, refresh e tratamento de erro
  words/
    [word].tsx             # Tela de detalhes da palavra (descrição, uso e áudio)
src/
  components/              # BrandHeader e WordCard
  context/                 # VocabularyContext (estado compartilhado entre telas)
  data/                    # sampleWords.ts (fallback local)
  services/                # api.ts e wordService.ts
  types/                   # word.ts (tipagem VocabularyWord)
```

---

## Como os Usuários Podem Utilizá-lo

### 1. Acessando a versão publicada (Web)
- **URL da aplicação:** [https://fiap-front-end-engineering.vercel.app](https://fiap-front-end-engineering.vercel.app)

Basta acessar o link pelo navegador (desktop ou celular):
1. Na tela **Início**, clique em **Explorar vocabulário** ou toque na **Palavra em destaque**.
2. Na aba **Vocabulário**, use a barra de busca para filtrar os termos ou clique em **Novas palavras** para gerar uma nova lista via BFF.
3. Clique em qualquer card para abrir os **Detalhes**, ler a explicação completa, conferir o **Caso de uso** e clicar em **Ouvir** para escutar a pronúncia.

### 2. Executando localmente

#### Pré-requisitos
- **Node.js** 20+ (compatível com Expo SDK 52)
- **Yarn** (`1.22.x`)
- Opcional: **Expo Go** no celular ou simulador iOS/Android

#### Instalação e execução

```bash
# 1. Clonar o repositório
git clone https://github.com/RaioneNascimento/work-front-end-engineering.git
cd work-front-end-engineering

# 2. Instalar dependências
yarn install

# 3. Configurar variáveis de ambiente
cp .env.example .env
```

Verifique o arquivo `.env`:

```env
EXPO_PUBLIC_API_URL=https://fiap-english-bff.onrender.com/api/vocabulary
```

> **Atenção:** Variáveis com prefixo `EXPO_PUBLIC_` ficam visíveis no bundle do cliente. Nunca armazene chaves privadas ou segredos da OpenAI no front-end.

Comandos disponíveis:

```bash
# Iniciar servidor Expo (permite abrir Web, iOS ou Android)
yarn start

# Abrir diretamente no navegador
yarn web

# Abrir no emulador Android / simulador iOS
yarn android
yarn ios

# Validar tipagem TypeScript
yarn typecheck
```

---

## Como Realizar o Deploy

O projeto gera uma aplicação web estática (SPA) na pasta `dist/`:

```bash
yarn build:web
```

### Deploy na Vercel
1. Conecte o repositório público no painel da **Vercel**.
2. Configure:
   - **Build Command:** `yarn build:web`
   - **Output Directory:** `dist`
3. Adicione a variável de ambiente `EXPO_PUBLIC_API_URL` com a URL do BFF.
4. O arquivo `vercel.json` já redireciona todas as rotas para `index.html`.

### Deploy na Netlify
1. Conecte o repositório na **Netlify**.
2. Configure:
   - **Build Command:** `yarn build:web`
   - **Publish Directory:** `dist`
3. Adicione `EXPO_PUBLIC_API_URL` nas variáveis de ambiente do site.
4. Para suportar recarregamento em rotas como `/words/...`, adicione `public/_redirects` com `/* /index.html 200`.

---

## API / BFF Utilizado

- **URL pública da API:** `https://fiap-english-bff.onrender.com/api/vocabulary` *(ou substitua pela URL da sua própria API no Render)*
- **Repositório da API:** `https://github.com/raionenascimento/fiap-english-bff` *(ou substitua pelo link do seu repositório da API)*

---

## Métricas de Web Vitals (Lighthouse)

Relatório gerado com o **Lighthouse** (*Chrome DevTools -> Lighthouse -> Navigation*) sobre a versão publicada em [`https://fiap-front-end-engineering.vercel.app/`](https://fiap-front-end-engineering.vercel.app/), em 07/12/2026.

📄 **Relatório completo:** [`lighthouse.pdf`](./lighthouse.pdf)

### Pontuações

| Categoria | Pontuação |
| --- | :---: |
| Performance | 🟠 74 |
| Accessibility | 🟢 96 |
| Best Practices | 🟢 100 |
| SEO | 🟠 82 |

### Métricas obtidas

| Métrica | Resultado | Meta recomendada |
| --- | :---: | :---: |
| First Contentful Paint (FCP) | 🔴 4.3 s | até 1.8 s |
| Largest Contentful Paint (LCP) | 🔴 4.4 s | até 2.5 s |
| Total Blocking Time (TBT) | 🟢 50 ms | até 200 ms |
| Cumulative Layout Shift (CLS) | 🟢 0 | até 0.1 |
| Speed Index | 🔴 4.3 s | até 3.4 s |

Os principais pontos de melhoria apontados pelo relatório são **reduzir JavaScript não utilizado** (economia estimada de 124 KiB) e **minificar o JavaScript** (3 KiB), o que tende a melhorar FCP e LCP.

### Significado das métricas avaliadas
- **LCP (Largest Contentful Paint):** mede o tempo de carregamento até o maior elemento visível na tela (título ou card principal) ser renderizado. Meta recomendada: até `2.5s`.
- **INP (Interaction to Next Paint):** mede a rapidez com que a página responde visualmente às interações do usuário (cliques em botões, digitação no filtro). Meta recomendada: até `200ms`.
- **CLS (Cumulative Layout Shift):** mede a estabilidade visual, verificando se blocos se deslocam inesperadamente enquanto a página termina de carregar. Meta recomendada: até `0.1`.
- **FCP (First Contentful Paint):** mede quanto tempo leva para o primeiro texto ou elemento visual aparecer na tela após o início do carregamento. Meta recomendada: até `1.8s`.
- **TTFB (Time to First Byte):** mede o tempo entre a requisição inicial do navegador e o recebimento do primeiro byte de resposta do servidor de hospedagem. Meta recomendada: até `800ms`.
- **TBT (Total Blocking Time):** mede o tempo total em que a thread principal ficou bloqueada impedindo resposta a eventos durante o carregamento (métrica de laboratório relacionada ao INP no Lighthouse). Meta recomendada: até `200ms`.

---

## Onde Encontrar Ajuda

Caso tenha dúvidas sobre o projeto, encontre algum bug ou queira contribuir:

- **Problemas e dúvidas do projeto:** abra uma *Issue* diretamente na aba [**Issues** deste repositório no GitHub](https://github.com/RaioneNascimento/work-front-end-engineering/issues) informando os passos para reproduzir o comportamento.
- **Dúvidas sobre o BFF:** consulte o repositório base da API em [`jaisonschmidt/fiap-bff`](https://github.com/jaisonschmidt/fiap-bff).
- **Documentação das tecnologias utilizadas:**
  - [Documentação do Expo](https://docs.expo.dev/)
  - [Documentação do Expo Router](https://docs.expo.dev/router/introduction/)
  - [Documentação do NativeWind](https://www.nativewind.dev/)
  - [Web Vitals (web.dev)](https://web.dev/articles/vitals)

---

## Autores do Projeto

| Nome | RM | GitHub |
| :--- | :--- | :--- |
| Italo Almeida | RM 373249 | — |
| Raione Nascimento | RM 370265 | [@RaioneNascimento](https://github.com/RaioneNascimento) |
| Matheus Sanches Garcia | RM 372951 | — |
