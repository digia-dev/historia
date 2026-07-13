# [030] - Load & Stress Testing

## Overview
Plan and execute load testing with k6 (Grafana k6) simulating realistic Indonesian user behavior — 1000 concurrent users at peak, flash sale scenarios (5000 concurrent), and API throughput targets.

## Objective
Validate that the platform handles projected traffic from Indonesia's top 5 cities (Jakarta, Surabaya, Bandung, Yogyakarta, Bali) with p95 API response < 500ms, AI Perfumer generation < 3s under load, and zero errors during flash sale events.

## Requirements
- [ ] k6 test scripts: scenario-based testing (browsing, checkout, AI Perfumer, mixed workload)
- [ ] Test scenarios: Browse (60% virtual users: view collection, search, view product), Purchase (20% VUs: complete checkout with payment), AI Perfumer (15% VUs: quiz -> formula -> save), Admin (5% VUs: admin dashboard operations)
- [ ] Traffic distribution: Jakarta 40%, Surabaya 20%, Bandung 15%, Yogyakarta 15%, Bali 10%
- [ ] Baseline test: 100 concurrent users, 5min ramp-up, 10min steady, 5min ramp-down
- [ ] Load test: 1000 concurrent users, 10min ramp-up, 20min steady, 5min ramp-down
- [ ] Stress test: 2000->5000 concurrent users step increase, find breaking point
- [ ] Spike test: 100 -> 3000 concurrent in 30s (flash sale simulation), 5min hold
- [ ] Soak test: 500 concurrent users for 4 hours (memory leak detection)
- [ ] Performance targets: p95 API < 500ms, p99 API < 2s, AI generation p95 < 3s, error rate < 0.1%, zero order failures
- [ ] Flash sale simulation: product endpoint caching validation, queue/bull for order processing, payment gateway 5x normal load
- [ ] Database targets: read queries < 50ms p95, write queries < 100ms p95, connection pool utilization < 70%
- [ ] Infrastructure targets: CPU < 70%, memory < 80%, auto-scaling triggers correctly
- [ ] Results analysis: k6 HTML report, Datadog APM correlation, bottleneck identification
- [ ] Bottleneck remediation plan: identify slow queries, cache strategies, code optimization
- [ ] Test environment: staging environment with production-like specs (scaled down 50%)
- [ ] Repeat after optimization: verify improvements, regression test
- [ ] Monthly load test schedule: automated load test via GitHub Actions, report generated and posted to Slack
- [ ] Indonesian network simulation: throttle bandwidth (3G/4G speeds), simulate latency (Jakarta <50ms, Surabaya <30ms via AWS ap-southeast-3)

## Dependencies
- [ ] DEP-027: Staging environment deployed
- [ ] DEP-029: Monitoring (Datadog APM for bottleneck analysis)

## Source Documents
- `C:\Historia\docs\20_Production_Implementation.md` - Performance targets, traffic projections

## Files to Create
- `load-testing/k6/config.js` - k6 configuration (base URL, thresholds, stages)
- `load-testing/k6/scenarios/browse.js` - Browse scenario
- `load-testing/k6/scenarios/purchase.js` - Purchase scenario
- `load-testing/k6/scenarios/ai-perfumer.js` - AI Perfumer scenario
- `load-testing/k6/scenarios/mixed.js` - Mixed workload scenario
- `load-testing/k6/scenarios/flash-sale.js` - Flash sale spike scenario
- `load-testing/k6/helpers.js` - Test helpers (random data, auth tokens)
- `load-testing/k6/data/users.json` - Test user pool
- `load-testing/k6/data/products.json` - Test product pool
- `load-testing/reports/` - Generated reports directory
- `.github/workflows/load-test.yml` - Scheduled load test workflow
- `load-testing/README.md` - Load testing guide and results interpretation

## Database Changes
None (uses staging database with anonymized production data)

## API Endpoints
All critical API endpoints tested under load

### Frontend Components
None (load testing)

### Backend Services
None (load testing)

### Tests Required
- Load test: 1000 concurrent users meeting p95 targets
- Stress test: Identify breaking point (max concurrent users)
- Spike test: 3000 concurrent flash sale, verify error rate < 0.1%
- Soak test: 4-hour run, verify no memory leaks or degradation
- Database test: Read/write query performance at peak load

### Acceptance Criteria
1. 1000 concurrent users: p95 API < 500ms, p99 < 2s
2. AI Perfumer generation: p95 < 3s, p99 < 5s
3. Flash sale spike (3000 users): error rate < 0.1%, order failures = 0
4. 4-hour soak: no memory leak, response time stable
5. Database queries: read p95 < 50ms, write p95 < 100ms
6. Auto-scaling triggers correctly at 70% CPU
7. Bottlenecks identified and documented in remediation plan
8. Repeat tests show improvement after optimization

### Definition of Done
- [ ] Test scripts complete
- [ ] Baseline test passed
- [ ] Load test passed
- [ ] Stress test completed
- [ ] Soak test completed
- [ ] Bottlenecks documented
- [ ] Remediation plan created
- [ ] Monthly schedule configured
