# Sales (POS) Rules

## POS Workflow

### Complete Sale Process
```
┌─────────────────────────────────────────────┐
│ STEP 1: IDENTIFY MEMBER                     │
├─────────────────────────────────────────────┤
│ • Scan member card            OR            │
│ • Enter Service Number        OR            │
│ • Enter National ID           OR            │
│ • Search by name (last resort)              │
└─────────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────────┐
│ STEP 2: VERIFY MEMBER                       │
├─────────────────────────────────────────────┤
│ • Check status = Active?                    │
│ • Display photo for verification            │
│ • Show quota remaining                      │
│ • If family: select which family member     │
└─────────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────────┐
│ STEP 3: ADD PRODUCTS                        │
├─────────────────────────────────────────────┤
│ • Scan product barcode        OR            │
│ • Search by name/SKU                        │
│ • Enter quantity (default: 1)               │
│ • System checks:                            │
│   - Stock available?                        │
│   - Quota allows?                           │
│   - Product limit OK?                       │
│ • Repeat for all products                   │
└─────────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────────┐
│ STEP 4: REVIEW CART                         │
├─────────────────────────────────────────────┤
│ • Show all items with prices                │
│ • Show subtotal                             │
│ • Apply promotions/discounts (automatic)    │
│ • Show final total                          │
│ • Can modify quantities / remove items      │
└─────────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────────┐
│ STEP 5: PAYMENT                             │
├─────────────────────────────────────────────┤
│ • Current: Cash only                        │
│ • Enter amount received                     │
│ • Calculate change                          │
│ • Future: Mobile money, Card, Credit        │
└─────────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────────┐
│ STEP 6: COMPLETE                            │
├─────────────────────────────────────────────┤
│ • Print receipt                             │
│ • Update stock (reduce)                     │
│ • Update member quota (add)                 │
│ • Sale recorded                             │
│ • Ready for next customer                   │
└─────────────────────────────────────────────┘
```

---

## Sale Validation Rules

### Before Sale Can Complete:
- [ ] Member is identified and verified
- [ ] Member status is Active
- [ ] At least one product in cart
- [ ] All products have sufficient stock
- [ ] Total does not exceed member quota (or override approved)
- [ ] Product limits not exceeded
- [ ] Payment received (for cash)

---

## Product Scanning Rules

### Barcode Found
```
1. Scan barcode
2. System finds product
3. Add to cart (qty = 1)
4. Scan again = increase quantity by 1
   OR manually change quantity
```

### Barcode NOT Found
```
Option A: Search by name
- Type product name
- Select from results

Option B: Search by SKU
- Type AFOS-XXXXX
- Exact match

Option C: Browse categories
- Navigate category tree
- Select product
```

### Rules:
- [ ] Unknown barcode shows error with option to search
- [ ] Recently sold products shown for quick access
- [ ] Favorites/frequent items configurable

---

## Quantity Rules

| Rule | Enforcement |
|------|-------------|
| Minimum qty = 1 | Cannot sell 0 or negative |
| Maximum qty = stock available | Cannot oversell |
| Product limit | Cannot exceed member's product quota |
| Decimal quantities | Only for weighted items (Kg) |

---

## Pricing at POS

### Price Displayed
- Always show selling price from product master
- Promotions applied automatically
- No manual price editing (security)

### Price Override
- [ ] Only managers can override price
- [ ] Requires reason
- [ ] Logged for audit
- [ ] Limited to X% discount maximum (configurable)

---

## Cart Operations

| Action | Description |
|--------|-------------|
| Add item | Scan or search |
| Change qty | +/- buttons or type number |
| Remove item | Delete from cart |
| Clear cart | Remove ALL items |
| Hold sale | Save cart, serve another customer |
| Recall sale | Resume held sale |

### Rules:
- [ ] Held sales expire after X hours (configurable)
- [ ] Cannot hold more than X sales simultaneously
- [ ] Clearing cart requires confirmation

---

## Payment Methods

### Current
| Method | Available |
|--------|-----------|
| Cash | ✅ Yes |

### Future
| Method | Status |
|--------|--------|
| Mobile Money (MTN, Airtel) | Planned |
| Bank Card | Planned |
| Salary Deduction | Planned |
| Split Payment | Planned |

### Cash Payment Rules:
- [ ] Enter amount received
- [ ] System calculates change
- [ ] Cannot complete if received < total
- [ ] Cash drawer opens on payment

---

## Receipt

### Receipt Contents
```
================================
        AFOS - [BRANCH NAME]
         [Branch Address]
================================
Date: 2024-12-04  Time: 14:30
Receipt #: KAN-20241204-00123
Cashier: John Doe
--------------------------------
Member: SGT Kagame Peter
Service #: RDF-12345
--------------------------------
ITEMS:
1x Inyange Milk 500ml      850
2x Bread White             1,200
1x Sugar 1kg               1,500
--------------------------------
Subtotal:                  3,550
Discount:                      0
--------------------------------
TOTAL:                     3,550
Cash:                      5,000
Change:                    1,450
--------------------------------
Quota Used Today:          3,550
Quota Remaining:          96,450
================================
     Thank you for shopping!
================================
```

### Rules:
- [ ] Receipt always printed (or digital option)
- [ ] Receipt number unique per day per branch
- [ ] Receipt shows quota info

---

## Sale Cancellation / Void

### Before Payment Complete
- Seller can cancel anytime
- No record created (or draft status)

### After Payment Complete
- Cannot cancel, must do RETURN
- See returns process

---

## End of Day / Shift

### Cashier Shift Close
```
1. Close current shift
2. Count cash in drawer
3. Enter counted amount
4. System compares: counted vs expected
5. Record discrepancy (over/short)
6. Print shift report
7. Hand over to manager / next shift
```

### Rules:
- [ ] Shift must be closed before leaving
- [ ] Cash discrepancy reported to manager
- [ ] Daily reconciliation required

---

## Offline Mode

### If Network Down:
- [ ] POS continues to work locally
- [ ] Sales saved locally
- [ ] Member quota checked against last known data
- [ ] When network returns: sync to server
- [ ] Conflict resolution for quota (server wins)

### Rules:
- [ ] Maximum offline time: X hours (configurable)
- [ ] Alert when offline too long
- [ ] Some operations blocked offline (returns, price override)
