# Ritmo — Rastreador de Metas Semanais

Aplicação web *mobile-first* para acompanhamento de hábitos e metas semanais, construída com foco em clareza visual, resposta imediata na interface (atualizações otimistas) e resiliência a falhas de rede.

---

## Stack & Ferramentas

- **Core:** React 19 + TypeScript + Vite
- **Estilização:** Tailwind CSS v4 (`@theme` com tokens semânticos)
- **Formulários & Validação:** React Hook Form + Zod v4
- **Roteamento:** React Router
- **Ícones:** Lucide React

---

## Arquitetura de Pastas

O projeto segue uma organização orientada por domínio (*Feature-Based Architecture*) para isolar regras de negócio, contratos de API e componentes visuais:

```text
src/
├── assets/                  # Ícones e recursos estáticos
├── components/              # Componentes globais reutilizáveis (BrandLogo, etc.)
├── hooks/                   # Hooks transversais (ex: useNetworkStatus)
├── features/
│   ├── auth/                # Autenticação (Login, Cadastro, Google SSO)
│   │   ├── components/
│   │   ├── pages/
│   │   ├── schemas/
│   │   └── services/
│   └── goals/               # Domínio principal de metas semanais
│       ├── components/      # Barra de progresso, pílulas, histórico, drawer/sheet
│       ├── pages/           # WeekDashboardPage (máquina de estados)
│       ├── schemas/         # Validações Zod (ex: createGoalSchema)
│       ├── services/        # Camada de integração com API (goalsService)
│       └── types/           # Contratos TypeScript (WeeklySummary, WeeklyGoal)
└── index.css                # Tokens do Design System (@theme) e regras de acessibilidade
```
---

## Design System & Regras de Interação

Toda a estilização deriva dos tokens declarados em `src/index.css`:
- **Superfícies:** `bg` (`#09090B`), `surface` (`#111113`), `fill-1` (`#18181B`), `fill-2` (`#222226`)
- **Destaque & Status:** `primary` (`#A3E635` — usado exclusivamente para ações principais, progresso e conclusões), `danger` (`#F87171`), `danger-bg` (`#450A0A`)
- **Tipografia:** `Inter` (`400`, `500`, `600`, `700`) com `tabular-nums` em contadores e horários
- **Acessibilidade:**
    - Indicador de foco (`:focus-visible`) exibido apenas na navegação por teclado
    - Respeito automático a `prefers-reduced-motion`
    - Drawer lateral no Desktop (`400px`) convertido automaticamente em Bottom Sheet no Mobile (`max-h-[92dvh]`)

---

## Fluxo de Estados & Contrato de API
A `WeekDashboardPage` opera sobre uma máquina de estados explícita (`loading`, `error`, `empty`, `ready`) combinada com detecção de conectividade em tempo real (`useNetworkStatus`):
1. **Offline-first visual:** Quando `navigator.onLine === false`, exibe banner informativo com o horário da última sincronização e bloqueia mutações (marcar, desfazer ou criar metas) para evitar dessincronização.

2. **Atualização Otimista:** Ao marcar ou desfazer uma conclusão, a barra de progresso, o contador da pílula e o histórico diário (`Sua semana`) são recalculados instantaneamente no cliente.

3. **Contratos prontos em `goals.service.ts`:**
    - `GET /weeks/current` → retorna `WeeklySummary`
    - `POST /goals` → recebe `{ title, desiredWeeklyFrequency }` (1 a 7) e valida duplicidade
---

## Como Executar Localmente

```bash
# Instalar dependências
npm install
# Rodar servidor de desenvolvimento
npm run dev
# Gerar build de produção
npm run build
```

---

## Roadmap do Front-End
- [x] **Task #01–03:** Setup, Design Tokens, Autenticação (Login, Cadastro, Google SSO) e detecção de rede
- [x] **Task #04:** Shell do Dashboard Semanal e máquina de estados (`loading`, `empty`, `error`, `offline`)
- [x] **Task #05:** Barra de progresso, pílulas interativas, histórico diário e estado de semana concluída (`100%`)
- [x] **Task #06:** Drawer/Bottom Sheet de Cadastro de Meta com validações Zod e checagem de duplicidade
- [ ] **Task #07:** Documentação arquitetural e contratos de integração *(em andamento)*
- [ ] **Task #08:** Gerenciar Metas (editar frequência/nome e excluir metas) *(em andamento)*
- [ ] **Task #09:** Fluxo de Recuperação de Senha (`Esqueci minha senha` e `Nova senha`)