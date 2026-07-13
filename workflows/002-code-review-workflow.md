# 002 Code Review Workflow

## Trigger
Pull request opened against main branch

## Responsible Agent
Reviewer (assigned by team lead)

## Required Skills
- Code Review
- Security Review
- CI/CD

## Steps
1. Author opens PR with description linking to task
2. CI runs lint + typecheck + tests
3. Assigned reviewer checks: architecture compliance, security, naming, test coverage
4. Reviewer approves or requests changes
5. Squash merge to main
6. Branch deleted

## Review Gates
- CI pipeline green (Step 2)
- Reviewer approval (Step 4)

## Completion Criteria
- PR merged to main
- Branch deleted
- CI passed on merge commit
