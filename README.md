# Emprestei

Aplicativo mobile para registrar **objetos emprestados** e saber sempre com quem estão as suas coisas.

Quem nunca emprestou um livro, um carregador ou uma ferramenta e depois esqueceu para quem foi? No Emprestei você registra o que emprestou, para quem e quando, com uma foto do item. Quando a pessoa devolve, basta marcar o empréstimo como devolvido.

Projeto da disciplina de Desenvolvimento Mobile (IFRJ — Campus Niterói), feito com **React Native + Expo**.

## Funcionalidades

- Login com validação de campos e mensagem de erro para credenciais inválidas
- Sessão salva: o usuário continua logado ao fechar e reabrir o app
- Rotas protegidas: sem login, nenhuma tela interna pode ser acessada
- CRUD completo de empréstimos: cadastrar, listar, ver detalhes, editar e excluir
- Marcar como devolvido / voltar para pendente
- Foto do item tirada pela **câmera** ou escolhida na **galeria**
- Lista separada em "Pendentes" e "Devolvidos", com "puxar para atualizar"
- Perfil com resumo (total, pendentes, devolvidos) e botão de sair

## Tecnologias e bibliotecas

| Tecnologia | Uso |
| --- | --- |
| [Expo SDK 58](https://docs.expo.dev) + React Native 0.88 | Base do app |
| TypeScript | Tipagem de todo o código |
| [Expo Router](https://docs.expo.dev/router/introduction/) | Navegação por arquivos (Stack + Tabs) e `Stack.Protected` para proteger rotas |
| Context API (React) | Estado global da sessão (`AuthContext`) e dos empréstimos (`EmprestimosContext`) |
| [@react-native-async-storage/async-storage](https://docs.expo.dev/versions/latest/sdk/async-storage/) | Persistência da sessão e dos empréstimos |
| [expo-image-picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) | Recurso nativo: câmera e galeria |
| [expo-file-system](https://docs.expo.dev/versions/latest/sdk/filesystem/) | Copia a foto para a pasta permanente do app |
| react-native-safe-area-context | `SafeAreaView` para respeitar notch e barras do sistema |
| @expo/vector-icons (Ionicons) | Ícones |
| ESLint (eslint-config-expo) | Padronização do código |

## Capturas de tela

<!-- Prints reais tiradas no celular. Salve-as em docs/screenshots/ com estes nomes. -->

| Login | Lista | Formulário |
| --- | --- | --- |
| <img src="docs/screenshots/login.jpg" width="220" /> | <img src="docs/screenshots/lista.jpg" width="220" /> | <img src="docs/screenshots/formulario.jpg" width="220" /> |

| Detalhes | Perfil | Câmera |
| --- | --- | --- |
| <img src="docs/screenshots/detalhes.jpg" width="220" /> | <img src="docs/screenshots/perfil.jpg" width="220" /> | <img src="docs/screenshots/camera.jpg" width="220" /> |

## Como rodar o projeto

**Pré-requisitos:** [Node.js](https://nodejs.org) 22.13 ou superior e o app **Expo Go** instalado no celular (Play Store / App Store).

```bash
# 1. Clonar o repositório
git clone https://github.com/<seu-usuario>/emprestei.git
cd emprestei

# 2. Instalar as dependências
npm install

# 3. Iniciar o servidor do Expo
npx expo start
```

4. Abra o **Expo Go** no celular e escaneie o QR Code que aparece no terminal (no iPhone, use a câmera).
5. O celular e o computador precisam estar na **mesma rede Wi-Fi**. Se não conectar (ex.: rede da faculdade), use `npx expo start --tunnel`.

## Credenciais de acesso (teste do login)

| E-mail | Senha |
| --- | --- |
| `teste@emprestei.com` | `123456` |

> A autenticação é simulada localmente em `src/services/authService.ts` (com um atraso de 800 ms para imitar uma API).

## Estrutura do projeto

```
src/
├── app/                        # Telas e navegação (Expo Router — cada arquivo é uma rota)
│   ├── _layout.tsx             # Raiz: AuthProvider, splash screen e proteção de rotas
│   ├── login.tsx               # Tela de login
│   └── (app)/                  # Área logada (só existe com usuário autenticado)
│       ├── _layout.tsx         # Stack + EmprestimosProvider
│       ├── (tabs)/
│       │   ├── _layout.tsx     # Abas: Empréstimos e Perfil
│       │   ├── index.tsx       # Lista (SectionList)
│       │   └── perfil.tsx      # Perfil, resumo e logout
│       └── emprestimo/
│           ├── [id].tsx        # Detalhes, devolver e excluir
│           └── form.tsx        # Cadastrar / editar
├── components/                 # Componentes reutilizáveis (Botao, CampoTexto, CartaoEmprestimo...)
├── contexts/                   # Estado global (AuthContext, EmprestimosContext)
├── services/                   # Acesso a dados: AsyncStorage, autenticação e fotos
├── types/                      # Tipos TypeScript (Usuario, Emprestimo...)
├── utils/                      # Datas, validações e alertas
└── constants/                  # Cores e espaçamentos (tema)
```

### Fluxo dos dados

```
Tela  →  Context (estado em memória)  →  Service  →  AsyncStorage / sistema de arquivos
```

As telas só conversam com os contexts (`useAuth`, `useEmprestimos`). Os contexts guardam o estado e chamam os services, que são os únicos que acessam o armazenamento.

## Requisitos da disciplina

| Requisito | Onde está |
| --- | --- |
| Login com validação e feedback visual | `src/app/login.tsx`, `src/utils/validacao.ts` |
| Sessão persistente (AsyncStorage) | `src/contexts/AuthContext.tsx`, `src/services/authService.ts` |
| Proteção de rotas e logout | `Stack.Protected` em `src/app/_layout.tsx`; logout em `perfil.tsx` |
| Dois padrões de navegação | Stack (`(app)/_layout.tsx`) + Tabs (`(tabs)/_layout.tsx`) |
| Mínimo de 4 telas | Login, Lista, Perfil, Detalhes e Formulário (5 telas) |
| Estado global (Context API) | `src/contexts/` |
| CRUD completo com persistência local | `src/services/emprestimoService.ts` |
| Carregamento e tratamento de erros | `ActivityIndicator`, botões com loading, `try/catch` + alertas |
| Recurso nativo do Expo | `expo-image-picker` (câmera/galeria) em `src/services/fotoService.ts` |
| Lista performática | `SectionList` em `src/app/(app)/(tabs)/index.tsx` |
| SafeAreaView, KeyboardAvoidingView e Flexbox | `login.tsx`, `form.tsx`, `[id].tsx` |

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm start` | Inicia o Expo |
| `npm run lint` | Verifica o código com ESLint |
| `npm run typecheck` | Verifica os tipos com TypeScript |
