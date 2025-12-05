# Supplier & Procurement Rules

## Supplier Registration

### Required Information
| Field | Required | Description |
|-------|----------|-------------|
| Supplier Name | Yes | Company/business name |
| TIN | Yes | Tax Identification Number |
| Contact Person | Yes | Primary contact |
| Phone | Yes | Contact phone |
| Email | Yes | Contact email |
| Address | Yes | Physical address |
| Bank Name | Yes | For payments |
| Bank Account | Yes | Account number |

### Rules:
- [ ] TIN must be unique (no duplicate suppliers)
- [ ] Supplier must be registered before contract
- [ ] Supplier status: Active, Suspended, Blacklisted

---

## Contracts / Tenders

### Contract Information
| Field | Required | Description |
|-------|----------|-------------|
| Contract Number | Yes | Unique identifier |
| Supplier | Yes | Link to supplier |
| Description | Yes | What the contract covers |
| Start Date | Yes | Contract effective date |
| End Date | Yes | Contract expiry date |
| Status | Yes | Draft, Active, Expired, Terminated |

### Contract Items (Products)
| Field | Required | Description |
|-------|----------|-------------|
| Product | Yes | Which product |
| Agreed Price | Yes | Contract price |
| Quantity | Optional | Total quantity contracted |
| Delivery Schedule | Optional | Expected delivery dates |

### Contract Statuses
| Status | Can Order? | Description |
|--------|------------|-------------|
| DRAFT | No | Being prepared |
| PENDING | No | Awaiting approval |
| ACTIVE | Yes | Can place orders |
| SUSPENDED | No | Temporarily stopped |
| EXPIRED | No | Past end date |
| TERMINATED | No | Ended early |

### Rules:
- [ ] Contract must be ACTIVE to place orders
- [ ] System alerts before contract expiry (30 days)
- [ ] Product prices from active contract used in receiving
- [ ] One product can be in multiple contracts (different suppliers)

---

## Purchase Orders (PO)

### PO Process
```
1. Procurement creates PO
   - Select contract / supplier
   - Add products and quantities
   - Set expected delivery date
   
2. PO Approval (if required)
   - Manager reviews
   - Approves or rejects
   
3. PO Sent to Supplier
   - Print or email PO
   - Status: ORDERED
   
4. Supplier Delivers
   - Delivery at Main Stock
   - Reference PO number
   
5. Receiving
   - Match delivery to PO
   - Record received quantities
   - Note any discrepancies
   
6. PO Complete
   - When fully received
   - Or closed with partial delivery
```

### PO Statuses
| Status | Description |
|--------|-------------|
| DRAFT | Being prepared |
| PENDING | Awaiting approval |
| APPROVED | Ready to send |
| ORDERED | Sent to supplier |
| PARTIAL | Partially received |
| COMPLETE | Fully received |
| CANCELLED | Order cancelled |

### Rules:
- [ ] PO against active contract only
- [ ] PO approval workflow configurable
- [ ] One PO = one supplier
- [ ] PO can have multiple deliveries (partial)

---

## Deliveries

### Delivery Process
```
1. Supplier arrives with goods
2. Store Keeper creates Receiving document
3. Reference PO number (if exists)
4. For each item:
   - Identify product
   - Check expiry dates
   - Count/verify quantity
   - Record any damage
5. Submit receiving
6. Approval (if required)
7. Stock updated
```

### Delivery Discrepancies
| Issue | Action |
|-------|--------|
| Received < Ordered | Note shortage, follow up |
| Received > Ordered | Accept extra OR reject |
| Damaged goods | Record, reject, claim |
| Wrong items | Reject, return to supplier |
| Missing expiry date | Do not accept perishables |

### Rules:
- [ ] Every delivery creates audit trail
- [ ] Photos of damage recommended
- [ ] Discrepancy triggers notification
- [ ] Supplier performance tracked

---

## Supplier Payments

### Payment Tracking
| Field | Description |
|-------|-------------|
| Invoice Number | Supplier's invoice |
| Invoice Date | Date of invoice |
| Invoice Amount | Total amount |
| Due Date | Payment deadline |
| Payment Status | Pending, Paid, Overdue |

### Rules:
- [ ] Payments tracked but processed externally
- [ ] System tracks what's owed per supplier
- [ ] Alerts for overdue payments
- [ ] Payment history per supplier

---

## Supplier Performance

### Metrics to Track
| Metric | Description |
|--------|-------------|
| On-time delivery % | Deliveries on or before date |
| Order accuracy % | Correct items and quantities |
| Quality issues | Number of quality complaints |
| Price competitiveness | Compared to market |

### Rules:
- [ ] Performance affects contract renewal
- [ ] Low performers flagged for review
- [ ] Reports available for management
