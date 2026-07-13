# 006 Release Workflow

## Trigger
Sprint completion, release candidates identified

## Responsible Agent
Release Manager

## Required Skills
- Release Management
- QA Engineering
- Security Engineering
- DevOps
- Product Management

## Steps
1. Release candidates identified from completed tasks
2. Integration testing on staging
3. Performance benchmark (Lighthouse 90+)
4. Security scan (dependency audit, secrets check)
5. Product demo and sign-off
6. Version tag (semver)
7. Production deployment
8. Post-release monitoring (24h)
9. Release notes published

## Review Gates
- Integration tests pass (Step 2)
- Lighthouse 90+ (Step 3)
- Security scan clean (Step 4)
- Product sign-off (Step 5)

## Completion Criteria
- Release deployed to production
- 24h monitoring without critical issues
- Release notes published
- Version tagged in repository
