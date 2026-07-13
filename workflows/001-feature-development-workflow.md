# 001 Feature Development Workflow

## Trigger
New feature request approved in product backlog

## Responsible Agent
Product Manager

## Required Skills
- Product Management
- Solution Architecture
- Full-Stack Engineering
- Security Engineering
- QA Engineering
- DevOps

## Steps
1. Product Manager creates feature spec from docs reference
2. Solution Architect reviews and assigns architecture impact
3. Tasks are decomposed into atomic units (from /TASKS/)
4. Engineers implement following skills (design database → create API → build component → write tests)
5. Code review with security engineer
6. QA tests feature against acceptance criteria
7. Deploy to staging, verify with product manager
8. Deploy to production

## Review Gates
- Architecture review sign-off (Step 2)
- Code review + security approval (Step 5)
- QA acceptance (Step 6)
- Product Manager verification on staging (Step 7)

## Completion Criteria
- Feature deployed to production
- All acceptance criteria met
- Tests passing (unit, integration, E2E)
- Documentation updated
