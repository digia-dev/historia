---
description: >-
  Activate a specific Historia agent by name. Usage: /agent <name>
  where name is one of: product-manager, solution-architect, frontend-engineer,
  backend-engineer, database-engineer, ai-engineer, devops-engineer, qa-engineer,
  ux-designer, security-engineer, performance-engineer.
agent: $1
---

Load and activate the requested agent. Read the full agent definition from `.opencode/agents/` and the task context from `/TASKS/` if a task number is also provided. Execute the agent's workflow according to its defined role and responsibilities.
