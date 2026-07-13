# 005 Deployment Checklist

## Pre-Deployment
- [ ] Docker images built and pushed to registry
- [ ] Database migrations run (no destructive changes without review)
- [ ] Environment variables configured (all secrets in vault/CI secrets)
- [ ] Staging smoke tests pass
- [ ] Lighthouse score 90+ on all page types
- [ ] CDN cache purged for updated static assets
- [ ] Sentry release tracking configured
- [ ] Monitoring dashboards updated
- [ ] Rollback plan documented
- [ ] SSL/TLS certificates valid
- [ ] Backup verified (pg_dump)
- [ ] Compliance verified: BPOM numbers valid, PSE registration active
