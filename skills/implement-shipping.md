---
name: implement-shipping
description: Use when integrating shipping. Covers RajaOngkir/Biteship, JNE/J&T/Sicepat/GoSend/GrabExpress, cost calculation, tracking, WebSocket status.
---

# Implement Shipping

## Purpose
Integrate RajaOngkir (primary) and Biteship (secondary) shipping providers per docs/13 section 9. Carriers: JNE, J&T, Sicepat, GoSend, GrabExpress, Anteraja, ID Express.

## Integration
- RajaOngkir starter/pro API for cost calculation
- RajaOngkir waybill tracking
- WebSocket for real-time shipping status updates

## Checklist
- [ ] Province → City → District → Subdistrict cascading selectors
- [ ] Multi-carrier cost comparison with ETD
- [ ] Weight-based pricing: 30ml=200g, 50ml=300g, 100ml=500g
- [ ] Cashless delivery (GoSend/GrabExpress) vs standard courier options
- [ ] Shipping cost caching (1h expiry via Redis)
- [ ] Tracking number → carrier URL mapping
- [ ] WebSocket events: picked_up, in_transit, out_for_delivery, delivered
- [ ] GoSend/GrabExpress real-time driver tracking (Phase 2)
