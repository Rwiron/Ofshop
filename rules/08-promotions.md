# Promotions & Pricing Rules

## Promotion Types

### 1. Price Reduction
```
Regular price: 1,000 RWF
Promotion price: 800 RWF
Savings: 200 RWF (20%)
```

### 2. Percentage Discount
```
10% off all dairy products
20% off selected items
```

### 3. Buy X Get Y
```
Buy 2 get 1 free
Buy 5 get 10% off
Buy 10 get 20% off
```

### 4. Bundle Deal
```
Bundle: Milk + Bread + Eggs = 2,500 RWF
(vs buying separately: 3,000 RWF)
```

### 5. Near-Expiry Clearance
```
Products expiring within 7 days: 30% off
Products expiring within 3 days: 50% off
```

---

## Promotion Configuration

### Required Fields
| Field | Description |
|-------|-------------|
| Name | Promotion name (e.g., "December Sale") |
| Type | Price reduction, %, Buy X Get Y, etc. |
| Start Date | When promotion begins |
| End Date | When promotion ends |
| Products | Which products included |
| Discount Value | Amount or percentage |

### Optional Fields
| Field | Description |
|-------|-------------|
| Branches | Specific branches (default: all) |
| Member Types | Specific member types (default: all) |
| Max Qty per Member | Limit per member |
| Max Total Qty | Total promotion stock |
| Min Purchase | Minimum cart value to qualify |

---

## Promotion Rules

### Application
- [ ] Promotions applied AUTOMATICALLY at POS
- [ ] No manual entry needed by seller
- [ ] Stackable or not configurable (usually NOT stackable)
- [ ] Best promotion wins (if multiple apply)

### Timing
- [ ] Promotion active only within date range
- [ ] Can set specific times (e.g., 8AM-12PM only)
- [ ] Expired promotions auto-deactivate

### Limits
- [ ] Per-member limits enforced
- [ ] Total quantity limits enforced
- [ ] When limit reached, promotion stops

### Visibility
- [ ] Receipt shows original price and discount
- [ ] Reports track promotion performance

---

## Near-Expiry Handling

### Process
```
1. System identifies products expiring soon
2. Alert sent to Stock Manager
3. Manager creates expiry promotion
4. OR automatic discount rules apply

Automatic Rules (configurable):
- 30 days before: No action
- 14 days before: 10% off
- 7 days before: 25% off
- 3 days before: 50% off
- Expiry date: REMOVE from sale
```

### Rules:
- [ ] FIFO enforced (sell oldest stock first)
- [ ] Near-expiry products flagged at POS
- [ ] Cannot sell expired products
- [ ] Expired stock = write-off (adjustment)

---

## Price Changes

### Regular Price Change (Not Promotion)
```
1. Procurement/Finance proposes price change
2. Reason: Supplier cost increase, market adjustment, etc.
3. Approval required (configurable)
4. Set effective date
5. Price updated system-wide on that date
```

### Rules:
- [ ] Price change affects ALL branches simultaneously
- [ ] No branch-specific pricing
- [ ] All changes logged with history
- [ ] Effective date can be future

---

## Approval Workflow

### Promotion Approval
| Action | Who Can Approve |
|--------|-----------------|
| Create promotion | Marketing, Manager |
| Approve < 20% discount | Branch Manager |
| Approve > 20% discount | HQ Manager |
| Approve > 50% discount | Director |

### Rules:
- [ ] High-value promotions need higher approval
- [ ] Audit trail for all approvals
- [ ] Rejected promotions archived with reason

---

## Reporting

### Promotion Reports
- Promotion performance (sales during promotion)
- Discount given (total RWF)
- Products sold on promotion
- Member participation
- ROI analysis

### Price Change Reports
- History of all price changes
- Margin impact
- Before/after comparison
