# 🗺️ Agents Matrix

This document outlines the directory and file structure of the **my-autonomous-app** workspace.

## 📂 Directory Tree

```text
my-autonomous-app/
├── [.agents/](file:///d:/git_repo/NPC_Aggregator/.agents)
│   ├── [agents.md](file:///d:/git_repo/NPC_Aggregator/.agents/agents.md)
│   ├── [workflows/](file:///d:/git_repo/NPC_Aggregator/.agents/workflows)
│   │   └── [startcycle.md](file:///d:/git_repo/NPC_Aggregator/.agents/workflows/startcycle.md)
│   └── [skills/](file:///d:/git_repo/NPC_Aggregator/.agents/skills)
│       ├── [write_specs.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/write_specs.md)
│       ├── [generate_code.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/generate_code.md)
│       ├── [audit_code.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/audit_code.md)
│       └── [deploy_cloud_run.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/deploy_cloud_run.md)
├── [production_artifacts/](file:///d:/git_repo/NPC_Aggregator/production_artifacts)               # (Phase 1 Output)
│   └── [college-financial-data-2026-05-25.json](file:///d:/git_repo/NPC_Aggregator/production_artifacts/college-financial-data-2026-05-25.json) # Saved in Step 1.4 ①
└── [npc_engine.py](file:///d:/git_repo/NPC_Aggregator/npc_engine.py)                               # Saved in Step 1.4 ②
```

---

## 🛠️ Components & Roles

### 🤖 Team Roles & Workflows
*   **[agents.md](file:///d:/git_repo/NPC_Aggregator/.agents/agents.md)**: Configuration file defining developer roles (Product Manager, Full-Stack Engineer, QA Engineer, DevOps Master) and operational instructions.
*   **[startcycle.md](file:///d:/git_repo/NPC_Aggregator/.agents/workflows/startcycle.md)**: Specifies the orchestration workflow workflow and phase transitions for the autonomous execution loop.

### 🧠 Skills (Agent Capabilities)
Located in the **[skills/](file:///d:/git_repo/NPC_Aggregator/.agents/skills)** directory:
1.  **[write_specs.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/write_specs.md)**: Product Manager specs validation, architectural scoping, and requirements capture.
2.  **[generate_code.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/generate_code.md)**: Core code construction, modular software creation, and library integration.
3.  **[audit_code.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/audit_code.md)**: Code review, security auditing, logic checking, and vulnerability patching.
4.  **[deploy_cloud_run.md](file:///d:/git_repo/NPC_Aggregator/.agents/skills/deploy_cloud_run.md)**: Build pipelines, packaging, artifact serving, and deployment.

### 📁 Output & Runtime
*   **[production_artifacts/](file:///d:/git_repo/NPC_Aggregator/production_artifacts)**: Stores the build and design outputs from preceding phases.
*   **[college-financial-data-2026-05-25.json](file:///d:/git_repo/NPC_Aggregator/production_artifacts/college-financial-data-2026-05-25.json)**: Sample execution metadata and data states.
*   **[npc_engine.py](file:///d:/git_repo/NPC_Aggregator/npc_engine.py)**: Python engine coordinating the overall NPC aggregator pipeline.