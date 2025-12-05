# Quota Management Rules

## Quota Concept

Quota = **How much a member can purchase** in a given period.

### Why Quota?
- Ensure fair distribution of subsidized goods
- Prevent hoarding
- Control overall consumption
- Larger families get larger allowances

---

## Quota Calculation

### Formula
```
Member Quota = Base Quota × Family Size Multiplier
```

### Base Quota (by Member Type)
| Member Type | Base Quota (RWF/month) | Notes |
|-------------|------------------------|-------|
| RDF | TBD | To be configured |
| RNP | TBD | To be configured |
| RCS | TBD | To be configured |
| OTHER | TBD | To be configured |

### Family Size Multiplier
| Family Size | Multiplier | Example (Base 100,000) |
|-------------|------------|------------------------|
| 1 (single) | 1.0 | 100,000 |
| 2 | 1.5 | 150,000 |
| 3 | 1.8 | 180,000 |
| 4 | 2.0 | 200,000 |
| 5 | 2.2 | 220,000 |
| 6 | 2.4 | 240,000 |
| 7+ | 2.5 | 250,000 (max) |

### Rules:
- [ ] Family size = 1 (member) + spouse + children
- [ ] Multiplier table is configurable by management
- [ ] Maximum family size for quota purposes (e.g., 7+)
- [ ] Quota is recalculated when family size changes

---

## Quota Types

### 1. Total Amount Quota (Primary)
```
Total purchases per month ≤ Member Quota
```
- Tracks total RWF spent
- Resets monthly
- Main quota control

### 2. Category Quota (Optional)
```
Category purchases ≤ Category Limit
```
- Example: Max 50,000 RWF on Electronics per month
- Prevents spending entire quota on one category
- Configurable per category

### 3. Product Quota (Optional)
```
Product quantity ≤ Product Limit
```
- Example: Max 2 bags of rice (50kg) per month
- For high-demand or scarce items
- Configurable per product

---

## Quota Period

### Default: Monthly
```
Period Start: 1st of month, 00:00:00
Period End: Last day of month, 23:59:59
```

### Rules:
- [ ] Quota resets automatically at period start
- [ ] Unused quota does NOT carry over
- [ ] Period is configurable (monthly, bi-weekly, etc.)

---

## Quota Checking at POS

### Process
```
1. Member identified
2. System calculates:
   - Current quota: 200,000 RWF
   - Used this period: 85,000 RWF
   - Remaining: 115,000 RWF
   
3. Sale total: 50,000 RWF
4. Check: 50,000 ≤ 115,000 ✓ OK
   
5. After sale:
   - Used: 135,000 RWF
   - Remaining: 65,000 RWF
```

### What Happens If Quota Exceeded?
```
Option A: Block sale entirely
- "Quota exceeded. Cannot complete sale."

Option B: Allow partial (configurable)
- "Remaining quota is 65,000. Sale total is 80,000."
- "Remove items worth 15,000 to proceed."

Option C: Manager override
- Manager enters code to approve over-quota sale
- Logged for audit
```

### Rules:
- [ ] Quota is checked BEFORE sale is finalized
- [ ] System shows remaining quota on POS screen
- [ ] Warning when approaching limit (e.g., 80% used)
- [ ] Over-quota handling is configurable

---

## Quota Adjustments

### Who Can Adjust?
- [ ] Only HQ authorized staff
- [ ] Requires reason
- [ ] Logged for audit

### Adjustment Types
| Type | Description |
|------|-------------|
| Increase | Special allowance (e.g., new baby, event) |
| Decrease | Penalty (e.g., policy violation) |
| Reset | Reset to calculated value |

### Rules:
- [ ] Adjustment requires approval
- [ ] Reason is mandatory
- [ ] Effective date can be specified
- [ ] Temporary adjustments expire automatically

---

## Quota Reporting

### Member View
- Current quota
- Used this period
- Remaining
- Days left in period
- History of purchases

### Management View
- Average quota utilization
- Members near limit
- Members exceeding (if allowed)
- Quota by category breakdown
