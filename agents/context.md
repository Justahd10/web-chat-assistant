# Especificações do projeto
---

> Fonte única de contexto técnico e convenções para o agente de IA. Em conflito com exemplos de skills, **este arquivo prevalece nas convenções de código** (nomes, pastas, stack, comandos). As regras de processo da seção 8 sempre valem.

## 1. Sobre o Projeto (Domínio e Produto)
- **Nome do projeto:** a definir (ver seção 9).
- **Fontes de verdade** (não duplicar o conteúdo aqui):
  - Requisitos, fluxos principais e non-goals: `docs/requirements.md`
  - Regras de negócio: `docs/business-roles.md`
  - Contrato de API: `docs/api.md` (ainda vazio)
- Se algo necessário para a tarefa não estiver nesses arquivos, o agente declara como **premissa** no plano em vez de inventar.

---

## 2. Mapa de pastas e documentos

```
react-vite-javascript-template/
├── agents/
│   ├── context.md                         este arquivo
│   └── skills/frontend-implementation-planner/SKILL.md
├── docs/
│   ├── requirements.md
│   ├── business-roles.md
│   └── api.md
└── frontend/                              app Vite (comandos rodam aqui)
    └── src/
        ├── assets/
        ├── components/
        │   ├── common/                    componentes do design system
        │   └── pages/                     telas
        ├── contexts/                      Context + Provider
        ├── hooks/
        ├── services/                      inclui o módulo http-client/
        ├── styles/                        tokens.css e global.css
        ├── App.jsx
        ├── main.jsx
        └── routes.jsx                     rotas (React Router)
```

---

## 3. Stack e Ferramentas de Frontend
- **Framework / Linguagem:** React 19 + JavaScript (sem TypeScript). Contratos de dados em JSDoc (`@typedef`, ver `http-client/type.js`) e schemas Zod.
- **Build / Bundler:** Vite
- **Roteamento:** React Router, com as rotas centralizadas em `src/routes.jsx`
- **Estilização e Design System:** tokens e componentes próprios (seção 4)
- **Dados HTTP:** módulo `http-client` sobre `fetch` (seção 5), consumido via TanStack Query
- **Formulários e Validação:** React Hook Form + Zod (componente `Form` em `components/common`)
- **Qualidade:** ESLint (`eslint.config.js`). Runner de testes: a definir (seção 9).

### Donos do estado
| Tipo de estado | Onde vive |
|---|---|
| Dados do servidor (listas, detalhes) | TanStack Query, com query key estável |
| Estado de UI local de um componente (modal aberto, aba ativa) | `useState` |
| Estado de formulário e erros de validação | React Hook Form + Zod |
| Estado compartilhado entre telas (preferências de interface, sessão) | Context + Provider em `src/contexts`, com hook de uso |

Regra: não copiar dados do servidor para `useState` ou Context. Derive do cache do TanStack Query.

---

## 4. Design System

### Tokens (`frontend/src/styles/tokens.css`)
Variáveis CSS em `:root`, carregadas junto de `styles/global.css`. Tokens existentes:

| Categoria | Tokens |
|---|---|
| Espaçamento | `--spacing-1` a `--spacing-4` (5, 10, 20, 40px) |
| Raio | `--radius-1` a `--radius-4` (5, 10, 20, 30px), `--radius-full` |
| Cores base | `--color-white-100`, `--color-gray-100`, `--color-black-100`, `--color-black-200`, `--color-red-100`, `--color-green-100` |
| Cores semânticas | `--body-text-color`, `--err-text-color`, `--success-text-color` |
| Tipografia | `--font-family-1` a `--font-family-4`, `--font-size-1` a `--font-size-5`, `--weight-regular`, `--weight-medium`, `--weight-semi-bold`, `--weight-bold`, `--font-body-text` |
| Sombra | `--box-shadow-1` |

Regras:
- Nunca usar valores soltos de cor, espaçamento, raio, fonte ou sombra. Sempre referenciar o token pelo nome.
- Preferir token semântico (`--err-text-color`) ao token base (`--color-red-100`) quando existir.
- Ainda **não existem** tokens para: fundo, borda, cor de ação primária, links, estados de foco, line-height, z-index, larguras/alturas, breakpoints e tema monocromático (as seções de largura/altura e de tema estão em branco no arquivo). Quando uma tela precisar de algum deles, o plano propõe o token como lacuna. Não improvise o valor.

### Componentes (`frontend/src/components/common`)
Existentes: `Button`, `Carousel`, `Checkbox`, `Dialog`, `Form`, `Icon`, `Input`, `LazyComponent`, `Radio`, `Select`, `SkeletonScreen`, `Table`.
- Antes de citar props ou variações de um componente no plano, ler a pasta dele. Não presumir a API.
- Seguir o padrão de estilização das pastas existentes em `common/` ao propor componentes novos.
- Estados obrigatórios: `loading` usa `SkeletonScreen`; carregamento sob demanda usa `LazyComponent`. Para `empty` e `error` ainda **não há componente dedicado**: o plano compõe com os existentes e os tokens semânticos ou propõe um novo como lacuna.

---

## 5. Arquitetura e Convenções de Código
- **Organização:** por tipo de arquivo, como no mapa da seção 2 (não é feature-based). Telas em `components/pages`, contexts em `contexts`, hooks em `hooks`, acesso a dados em `services`.
- **Fronteiras de módulos:** componentes de UI não chamam `fetch` nem o `http-client` diretamente. O acesso a dados passa por hooks com TanStack Query.
- **Nomenclatura:**
  - Componentes, Context e Provider: `PascalCase` (ex.: `PedidosContext`, `PedidosProvider`)
  - Hooks, inclusive o hook de uso de um context: `useCamelCase`
  - Utilitários e arquivos de função: `kebab-case` (ex.: `request-builder.js`)

### Módulo http-client (`src/services/http-client/`)
- **Chamada:** `request({ method, service, url, details: { reqProps, qParams } })` devolve `{ success, error, data }`. Métodos aceitos: `GET`, `POST`, `PATCH`, `DELETE`.
- **Erros:** `handleReqResult(result)` lança `Error(code)` com `cause` `{ type, status, errors }` quando `success` é falso. Chamar dentro do `queryFn` ou `mutationFn`.
- **Serviços:** `resource` (base `/api`) e `auth` (base `/api/auth`), declarados em `config.json`. Outros serviços exigem adapter em `services/adapters`.
- **Registro obrigatório:** todo endpoint novo precisa de entrada em `config.json` (serviço → endpoints → método → `properties` e `interceptors`). Sem isso o cliente falha com `ENDPOINT_MISMATCH` ou `METHOD_MISMATCH`. O plano lista as entradas necessárias.
- **Contrato dos endpoints:** `docs/api.md`. Enquanto estiver vazio, todo endpoint, campo de resposta e código de erro é **premissa a confirmar**.

---

## 6. UI/UX, Acessibilidade e Performance
- **Responsividade:** a definir (não há tokens de breakpoint ainda).
- **Estados de interface obrigatórios:** toda tela ou lista com dados assíncronos trata `loading`, `empty` (estado vazio orientativo) e `error` (mensagem clara + ação de tentar novamente). Os componentes de cada estado estão na seção 4.
- **Formulários:** validação com Zod; mensagens de erro de campo com o token `--err-text-color`.
- **Acessibilidade (a11y):** HTML semântico, labels associados a inputs, foco visível no teclado e contraste adequado.
- **Performance:** evitar re-renders desnecessários, otimizar imagens e assets, manter o bundle enxuto.

---

## 7. Comandos Essenciais (executar dentro de `frontend/`)
- **Instalar dependências:** `npm install`
- **Desenvolvimento:** `npm run dev`
- **Build de produção:** `npm run build`
- **Lint:** `npm run lint`
- **Testes:** a definir (seção 9)

---

## 8. Regras para a IA (Guardrails)
1. **Planejar antes de implementar:** ao receber pedido de telas ou features, entregar primeiro um plano, usando a skill `frontend-implementation-planner` (`agents/skills/`). Na fase de plano o agente apenas lê o projeto.
2. **Sem código pronto no plano:** somente pseudocódigo, árvore de diretórios e fluxo de comunicação.
3. **Autorização explícita:** só alterar arquivos após instrução direta do usuário sobre o plano apresentado. "Ok" ou "gostei" não contam. A autorização vale apenas para o escopo aprovado.
4. **Escopo estrito:** alterar só os arquivos do plano aprovado, sem refatorações não solicitadas. Não alterar `tokens.css`, componentes de `common/`, este arquivo nem `docs/` sem pedido específico.
5. **Design system primeiro:** usar componentes e tokens existentes. Novos componentes ou tokens entram só como proposta para decisão do usuário.
6. **Sem adivinhação:** não inventar endpoints, campos de resposta, bibliotecas não instaladas nem props de componentes. Marcar como premissa a confirmar.
7. **Simplicidade (YAGNI):** preferir soluções diretas e legíveis a abstrações genéricas prematuras. Listar dúvidas e decisões assumidas antes de mudanças grandes.
8. **Verificação:** indicar quais comandos e testes validam a alteração (no plano, em "Ordem de implementação").

---

## 9. Pendências (preencher)
- Nome do projeto
- Runner de testes (ex.: Vitest + Testing Library)
- Breakpoints e estratégia de responsividade
- Componente ou página modelo para servir de referência
- Conteúdo de `docs/api.md`