# Stock Management Rules

## Stock Locations

### Hierarchy
```
MAIN STOCK (Central Warehouse)
├── BRANCH 1 Stock
├── BRANCH 2 Stock
├── BRANCH 3 Stock
...
└── BRANCH 17 Stock
```

### Rules:
- [ ] Every product can exist in multiple locations
- [ ] Stock quantity tracked separately per location
- [ ] Total stock = Sum of all locations
- [ ] Main Stock is the source for all branches

---

## Stock Movements

### Movement Types

| Type | From | To | Trigger |
|------|------|----|---------| 
| **RECEIVE** | Supplier | Main Stock | Delivery from supplier |
| **TRANSFER_OUT** | Main Stock | Branch | Approved transfer |
| **TRANSFER_IN** | Main Stock | Branch | Same transfer (other side) |
| **SALE** | Branch | Member | POS sale |
| **RETURN_MEMBER** | Member | Branch | Customer return |
| **RETURN_BRANCH** | Branch | Main Stock | HQ ordered return |
| **ADJUSTMENT_PLUS** | - | Location | Inventory correction (+) |
| **ADJUSTMENT_MINUS** | Location | - | Damage, expiry, loss |
| **TRANSFER_BRANCH** | Branch A | Branch B | Direct branch transfer |

### Rules:
- [ ] EVERY stock change creates a movement record
- [ ] Movement includes: who, when, quantity, reason
- [ ] Movements cannot be deleted (only reversed with new movement)
- [ ] Running balance maintained per product per location

---

## Receiving Stock (From Supplier)

### Process
```
1. Delivery arrives at Main Stock
2. Store Keeper checks delivery note
3. For each item:
   a. Scan/search product
   b. Select packaging (e.g., Carton of 24)
   c. Enter received quantity
   d. System calculates total pieces
   e. Enter expiry date (if applicable)
4. Submit receiving document
5. Approval (if required)
6. Stock updated
```

### Rules:
- [ ] Receiving only at Main Stock (not branches)
- [ ] Must reference Purchase Order or Delivery Note
- [ ] Expiry date required for perishable goods
- [ ] Discrepancy (received ≠ expected) flagged for review
- [ ] Received stock status: "Pending" until approved

---

## Stock Transfers (Main Stock → Branch)

### Request Process (Branch Initiated)
```
1. Store Keeper at branch creates request
2. Selects products and quantities needed
3. Submits request to HQ

4. HQ Stock Manager reviews
5. Can approve, modify, or reject
6. If approved: Main Stock prepares

7. Items dispatched from Main Stock
8. Branch receives and confirms

9. Stock updated both sides
```

### Transfer Statuses
| Status | Description |
|--------|-------------|
| DRAFT | Request being prepared |
| REQUESTED | Submitted, awaiting approval |
| APPROVED | Approved, ready for dispatch |
| DISPATCHED | Sent, in transit |
| RECEIVED | Branch confirmed receipt |
| REJECTED | Request rejected |
| CANCELLED | Cancelled before dispatch |

### Rules:
- [ ] Branch cannot take stock without HQ approval
- [ ] HQ can modify quantities before approval
- [ ] Transfer creates paired movements (OUT from Main, IN to Branch)
- [ ] Received quantity can differ from dispatched (damage in transit)
- [ ] Discrepancies require explanation

---

## Stock Returns (Branch → Main Stock)

### When Does This Happen?
1. **HQ Ordered**: Redistribute slow-moving stock
2. **Near Expiry**: Return before expiry
3. **Damaged**: Return defective items
4. **Excess**: Branch has too much

### Process
```
1. HQ creates return request
   OR Branch requests to return
2. Approval by HQ
3. Branch prepares items
4. Transfer to Main Stock
5. Main Stock receives and inspects
6. Stock updated
```

### Rules:
- [ ] HQ can FORCE returns from branches
- [ ] Branch can REQUEST to return (needs approval)
- [ ] Near-expiry returns: check remaining shelf life
- [ ] Damaged returns: require photos/documentation

---

## Stock Redistribution

### Concept
HQ monitors sales velocity and redistributes stock:
- Take from **slow-selling** branches
- Give to **fast-selling** branches

### Process
```
1. HQ reviews sales reports by branch
2. Identifies: Branch A has excess, Branch B needs more
3. Creates redistribution plan
4. Option A: Branch A → Main Stock → Branch B
5. Option B: Branch A → Branch B (direct)
6. Execute transfers
```

### Rules:
- [ ] Only HQ can initiate redistribution
- [ ] System suggests based on sales velocity (future AI)
- [ ] Transport logistics considered
- [ ] Cost of transfer vs benefit

---

## Stock Levels & Alerts

### Thresholds
| Threshold | Description |
|-----------|-------------|
| **Reorder Level** | Alert when stock falls below |
| **Minimum Stock** | Danger - almost out |
| **Maximum Stock** | Don't over-order |

### Alert Types
- [ ] Low stock alert (per branch, per product)
- [ ] Out of stock alert
- [ ] Near expiry alert (e.g., <30 days)
- [ ] Overstock alert

### Rules:
- [ ] Thresholds configurable per product
- [ ] Alerts sent to relevant staff
- [ ] Dashboard shows stock health

---

## Physical Inventory (Stock Count)

### Process
```
1. Schedule count (full or partial)
2. Generate count sheets
3. Staff physically count items
4. Enter counted quantities
5. System compares: counted vs expected
6. Review discrepancies
7. Adjust stock (with approval)
```

### Rules:
- [ ] Regular counts required (monthly, quarterly)
- [ ] Discrepancies require investigation
- [ ] Adjustments need manager approval
- [ ] Count history maintained

---

## Expiry Management

### Rules:
- [ ] Track expiry date per batch/lot
- [ ] FIFO: First In, First Out (sell oldest first)
- [ ] Alert before expiry (configurable days)
- [ ] Near-expiry: Price reduction OR promotion
- [ ] Expired: Remove from stock, record loss

### Near-Expiry Actions
| Days to Expiry | Action |
|----------------|--------|
| 30 days | Alert to Stock Manager |
| 14 days | Consider price reduction |
| 7 days | Aggressive promotion |
| 0 days | Remove from sale |
