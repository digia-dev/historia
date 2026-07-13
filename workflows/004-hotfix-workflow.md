# 004 Hotfix Workflow

## Trigger
P0/P1 production bug reported

## Responsible Agent
On-call Engineer

## Required Skills
- Incident Response
- Full-Stack Engineering
- Site Reliability

## Steps
1. Bug reported with severity P0/P1
2. Hotfix branch from main
3. Minimal fix (no refactoring)
4. Skip staging if P0 (direct to production with monitoring)
5. Post-fix RCA within 24h
6. Merge back to main

## Review Gates
- Severity classification confirmed (Step 1)
- Emergency code review (minimal pair review)
- Monitoring confirms error rate drops (Step 4)

## Completion Criteria
- Production incident resolved
- RCA completed within 24h
- Changes merged back to main
