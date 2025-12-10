# 🏘️ Village Idle# React + TypeScript + Vite



An incremental village-building game with real-time scheduling and local commerce integration. Players manage villagers, construct buildings, gather resources, and progress through a research tree while respecting work-life balance (35h/week work limit).This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## 🎮 Core FeaturesCurrently, two official plugins are available:



- **Real-time Scheduling System**: Villagers work based on device clock (35h/week max, no weekends)- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- **Resource Management**: Complex production chains with transformation buildings- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- **Research System**: Tech tree with unlockable buildings and production bonuses

- **Villager Management**: Individual traits, skills, happiness, and fatigue systems## React Compiler

- **Grid-based Building**: 16x16 tile expandable grid system

- **Offline Production**: Continues when you're away (respecting schedules)The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).



## 🚀 Quick Start## Expanding the ESLint configuration



### PrerequisitesIf you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:



- **Node.js** 18+ (LTS recommended)```js

- **npm** 9+ or compatible package managerexport default defineConfig([

  globalIgnores(['dist']),

### Installation  {

    files: ['**/*.{ts,tsx}'],

```bash    extends: [

# Install dependencies      // Other configs...

npm install

      // Remove tseslint.configs.recommended and replace with this

# Start development server      tseslint.configs.recommendedTypeChecked,

npm run dev      // Alternatively, use this for stricter rules

```      tseslint.configs.strictTypeChecked,

      // Optionally, add this for stylistic rules

The app will be available at `http://localhost:5173` (or next available port).      tseslint.configs.stylisticTypeChecked,



### Building for Production      // Other configs...

    ],

```bash    languageOptions: {

npm run build      parserOptions: {

npm run preview  # Preview production build locally        project: ['./tsconfig.node.json', './tsconfig.app.json'],

```        tsconfigRootDir: import.meta.dirname,

      },

## 📁 Project Structure      // other options...

    },

```  },

village-idle/])

├── src/```

│   ├── components/          # React components

│   │   ├── building/       # Building-related UIYou can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

│   │   ├── hud/           # Heads-up display components

│   │   ├── research/      # Tech tree UI```js

│   │   ├── ui/            # Shared UI components// eslint.config.js

│   │   └── villager/      # Villager management UIimport reactX from 'eslint-plugin-react-x'

│   ├── config/             # Game configuration & dataimport reactDom from 'eslint-plugin-react-dom'

│   │   ├── buildings.ts   # Building definitions

│   │   ├── technologies.ts # Research treeexport default defineConfig([

│   │   └── villagerTraits.ts # Trait system  globalIgnores(['dist']),

│   ├── hooks/              # Custom React hooks  {

│   │   ├── useAutoSave.ts    files: ['**/*.{ts,tsx}'],

│   │   ├── useBuildingUpdater.ts    extends: [

│   │   ├── useProductionLoop.ts      // Other configs...

│   │   └── useResearchUpdater.ts      // Enable lint rules for React

│   ├── lib/                # External integrations      reactX.configs['recommended-typescript'],

│   │   └── firebase.ts    # Firebase setup (placeholder)      // Enable lint rules for React DOM

│   ├── renderer/           # PixiJS rendering logic      reactDom.configs.recommended,

│   ├── store/              # Zustand state management    ],

│   │   ├── gameStore.ts   # Global game state    languageOptions: {

│   │   ├── gridStore.ts   # Grid & chunks      parserOptions: {

│   │   ├── buildingStore.ts # Buildings        project: ['./tsconfig.node.json', './tsconfig.app.json'],

│   │   ├── resourceStore.ts # Resources        tsconfigRootDir: import.meta.dirname,

│   │   ├── villagerStore.ts # Villagers      },

│   │   └── researchStore.ts # Research progress      // other options...

│   ├── types/              # TypeScript definitions    },

│   ├── utils/              # Pure utility functions  },

│   │   ├── productionUtils.ts])

│   │   ├── scheduleUtils.ts```

│   │   └── researchEffects.ts
│   ├── App.tsx             # Main application
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles (Tailwind)
├── docs/                   # Documentation
│   ├── FEATURE_*.md       # Feature specifications
│   ├── GLOSSARY.md        # Game mechanics glossary
│   └── infos.md           # Comprehensive game docs
├── action-plan/            # Development roadmap
├── code-review/            # Known issues & fixes
├── public/                 # Static assets
└── .github/                # GitHub configuration
    ├── copilot-instructions.md # AI agent instructions
    └── agents/            # Specialized agent configs
```

## 🏗️ Architecture

### State Management (Zustand)

The game uses **6 separate Zustand stores** for state management:

- **gameStore**: Global game settings, time, paused state
- **gridStore**: Grid chunks, tile data
- **buildingStore**: Building placement, construction, upgrades
- **resourceStore**: Resource inventory, limits
- **villagerStore**: Villager data, scheduling, assignments
- **researchStore**: Tech tree, unlocks, active research

Each store is isolated with devtools and persist middleware for debugging and save/load functionality.

### Game Loops

Three concurrent loops drive the game:

1. **Production Loop** (10s interval) - Processes all buildings, calculates production
2. **Building Updater** (1s interval) - Updates construction progress
3. **Auto-Save** (30s interval) - Persists state to localStorage

### Rendering

- **PixiJS v7** for canvas-based 16x16 tile grid
- **React** for UI overlays
- **Tailwind CSS** for styling (no vanilla CSS files)

### Real-Time Scheduling

The **most complex mechanic** - villagers work based on device clock:
- Max 35 hours/week (Monday-Friday only)
- Weekends are HARD LOCKED (no production)
- Production calculated per 10s tick based on current time vs schedule
- See `src/utils/scheduleUtils.ts` for implementation

## 🛠️ Development

### Tech Stack

- **React 18** + **TypeScript** (strict mode)
- **Vite** for build tooling
- **Zustand** v5 for state management
- **PixiJS** v7 for rendering
- **Tailwind CSS** v4 for styling
- **Firebase** for backend (Auth, Firestore) - placeholder implementation
- **ESLint** for code quality

### Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
// Instead of: import { Button } from '../../../components/ui/Button'
import { Button } from '@/components/ui/Button'

// Available aliases:
// @/* → src/*
// @/components/* → src/components/*
// @/config/* → src/config/*
// @/hooks/* → src/hooks/*
// @/lib/* → src/lib/*
// @/store/* → src/store/*
// @/types/* → src/types/*
// @/utils/* → src/utils/*
```

### Code Conventions

- **File naming**: `kebab-case.ts` for files, `PascalCase.tsx` for components
- **Component naming**: PascalCase (e.g., `BuildingInfoPanel`)
- **Hook naming**: `useCamelCase` (e.g., `useProductionLoop`)
- **Store naming**: `camelCase` for actions (e.g., `addResource`)
- **Strict TypeScript**: No `any` types, use enums for constants

### Debugging

- Zustand DevTools enabled in development
- React DevTools compatible
- Debug mode: Set `useGameStore.getState().settings.debug = true`

## 🎯 Current Status

**Phase**: Alpha Development (Phase 3 - Research & UI)

**Working Features**:
- ✅ Grid system with building placement
- ✅ Resource production and storage
- ✅ Villager recruitment and management
- ✅ Work scheduling system (35h/week)
- ✅ Research tree structure
- ✅ Building upgrades
- ✅ Offline production calculation

**In Progress**:
- 🔄 Research effect application (ISSUE_009)
- 🔄 Transformation building consumption (ISSUE_008)
- 🔄 UI polish and animations

**See**: `action-plan/SPRINT_1_CRITICAL.md` for active work

## 🐛 Known Issues

See `code-review/` folder for detailed issue documentation:

- **ISSUE_008**: Bakery/Sawmill don't consume resources (Priority 1)
- **ISSUE_009**: Research bonuses not applied (Priority 1)
- **ISSUE_006**: Schedule validation counts weekend hours
- **ISSUE_007**: Dev mode bypass breaks testing

Full issue list: `code-review/README.md`

## 📚 Documentation

- **Game Design**: `docs/infos.md` - Comprehensive game documentation
- **Features**: `docs/FEATURE_*.md` - Individual feature specifications
- **Glossary**: `docs/GLOSSARY.md` - Game mechanics explained
- **Action Plan**: `action-plan/START_HERE.md` - Development roadmap
- **Code Review**: `code-review/REVIEW_SUMMARY.md` - Technical debt tracking

## 🤝 Contributing

This is a local development project. Key guidelines:

1. **No Git/GitHub**: All development is local
2. **Follow TypeScript strict mode**: No type shortcuts
3. **Use Tailwind CSS**: No new CSS files
4. **Test manually**: Run through test scenarios before committing work
5. **Document issues**: Add to `code-review/` with ISSUE_XXX format
6. **Update action plans**: Reflect progress in `action-plan/`

## 📄 License

Private project - All rights reserved

## 🎨 Design Philosophy

- **Anti-AI-Aesthetic**: No generic gradients, excessive whitespace, or cookie-cutter designs
- **Work-Life Balance**: Game mechanics promote healthy work schedules
- **Local First**: Privacy-focused, no tracking, local storage
- **Accessibility**: WCAG 2.1 AA compliance target
- **Performance**: <100KB initial JS bundle target

---

**Version**: 0.1.0 (Alpha)  
**Last Updated**: November 21, 2025  
**Status**: 🟢 Active Development
