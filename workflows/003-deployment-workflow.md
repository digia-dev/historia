# 003 Deployment Workflow

## Trigger
Release branch ready for production deployment

## Responsible Agent
DevOps Engineer

## Required Skills
- DevOps
- QA Engineering
- Product Management
- Site Reliability

## Steps
1. Release branch cut from main
2. Staging deployment and smoke tests
3. QA regression suite run
4. Product Manager sign-off
5. Production deployment (staggered: 10% → 50% → 100%)
6. Post-deploy monitoring (15min Sentry/Datadog watch)
7. Rollback plan if error rate > 1%

## Review Gates
- Staging smoke tests pass (Step 2)
- QA regression pass (Step 3)
- Product Manager sign-off (Step 4)
- Error rate threshold check (Step 7)

## Completion Criteria
- Production running 100% traffic
- Error rate < 1% after 15min monitoring
- Rollback plan documented and ready
