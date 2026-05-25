# Skills & Agent Claude Code

**Technical Research — Febrero 2026 · Creai Tech**

> De pair programming a trabajo multi-agente autónomo en paralelo.

---

## Objetivo

Demostrar el workflow multi-agente de Claude Code: un orquestador despacha dos subagentes simultáneamente — uno construye el backend FastAPI, otro el frontend React, cada uno en su propia rama aislada vía git worktrees. Al finalizar, el usuario invoca `/code-review` en vivo para validar calidad sobre el backend.

## Cómo correrlo

```bash
./run.sh         # arranca backend (8000) + frontend (5173)
/demo-build      # lanza ambos agentes en paralelo
/code-review     # valida calidad del backend en vivo
```

`run.sh` auto-detecta si los worktrees ya existen (post `/demo-build`) y corre la app completa; si no, corre los skeletons.

## Estructura

```
feb-2026-demoday-skills/
├── .claude/
│   └── skills/
│       ├── demo-build/      # Orquestador — 2 subagentes en paralelo
│       └── code-review/     # Code review: ruff + pytest
├── demo/
│   ├── backend/             # FastAPI skeleton → subagente lo completa
│   │   ├── main.py
│   │   ├── requirements.txt
│   │   └── tests/
│   └── frontend/            # React skeleton → subagente lo completa
│       ├── src/App.jsx
│       └── package.json
├── docs/
│   ├── WORKFLOW.md          # Diagrama del flujo completo
│   ├── demo-script.md       # Guión de 10 minutos
│   └── plans/               # Plan de implementación
├── run.sh                   # Arranca backend + frontend
├── CLAUDE.md                # Estándares de código del demo
└── README.md
```

Los worktrees viven en `<git_root>/.worktrees/feature/{backend,frontend}/` — fuera de esta carpeta para mantenerlos compartidos con otras ramas.

## Workflow

```
/demo-build
    ↓
[Worktree: feature/backend]    [Worktree: feature/frontend]
         ↓                               ↓
[Subagente: Backend]           [Subagente: Frontend]
  FastAPI + tests                 React UI + CRUD
         ↓                               ↓
         └──────────── ✅ ──────────────┘
                       ↓
              /code-review (manual)
                       ↓
          ruff + pytest → fixes → commit
                       ↓
                   ./run.sh
                       ↓
        localhost:8000 (API) + localhost:5173 (UI)
```

## Skills globales referenciadas

| Skill                              | Propósito                       |
| ---------------------------------- | ------------------------------- |
| `/brainstorming`                   | Diseñar antes de codear         |
| `/writing-plans`                   | Plan TDD detallado              |
| `/executing-plans`                 | Ejecutar con checkpoints        |
| `/systematic-debugging`            | Root cause → fix → verify       |
| `/using-git-worktrees`             | Aislamiento por feature         |
| `/finishing-a-development-branch`  | Merge + cleanup                 |
