# Reports & Analytics Rules

## Report Categories

### 1. Sales Reports

| Report | Frequency | Users |
|--------|-----------|-------|
| Daily Sales Summary | Daily | Branch, HQ |
| Sales by Product | Daily/Weekly | HQ |
| Sales by Category | Weekly/Monthly | HQ |
| Sales by Branch | Daily/Weekly | HQ |
| Sales by Member Type | Monthly | HQ |
| Sales Trend Analysis | Monthly | Management |
| Top Selling Products | Weekly | HQ |
| Slow Moving Products | Weekly | HQ |

### 2. Stock Reports

| Report | Frequency | Users |
|--------|-----------|-------|
| Current Stock Levels | Real-time | All |
| Stock by Branch | Real-time | HQ |
| Low Stock Alert | Real-time | Stock Manager |
| Stock Movement History | On-demand | HQ |
| Expiring Stock | Daily | Stock Manager |
| Stock Valuation | Monthly | Finance |
| Inventory Count Report | As needed | All |
| Stock Transfer Report | Weekly | HQ |

### 3. Member Reports

| Report | Frequency | Users |
|--------|-----------|-------|
| Active Members Count | Monthly | HQ |
| Member Registration | Monthly | HQ |
| Quota Utilization | Monthly | HQ |
| Top Buyers | Monthly | Management |
| Inactive Members | Monthly | HQ |
| Member by Type | Monthly | HQ |
| Family Statistics | Monthly | HQ |

### 4. Financial Reports

| Report | Frequency | Users |
|--------|-----------|-------|
| Revenue by Branch | Daily/Monthly | Finance |
| Revenue by Category | Monthly | Finance |
| Profit Margin Report | Monthly | Finance |
| Cash Collection | Daily | Finance |
| Supplier Payments Due | Weekly | Finance |
| Promotions Cost | Monthly | Finance |
| Write-offs (Expiry/Damage) | Monthly | Finance |

### 5. Supplier Reports

| Report | Frequency | Users |
|--------|-----------|-------|
| Supplier Performance | Monthly | Procurement |
| Contract Status | Monthly | Procurement |
| Delivery Report | Weekly | Procurement |
| Purchase Order Status | Weekly | Procurement |
| Pending Payments | Weekly | Finance |

### 6. Operational Reports

| Report | Frequency | Users |
|--------|-----------|-------|
| Branch Performance | Weekly | Management |
| Staff Performance | Monthly | Management |
| Cashier Shift Report | Daily | Branch Manager |
| Transaction Log | On-demand | Audit |
| System Usage | Monthly | IT |

---

## Dashboard KPIs

### HQ Dashboard
```
┌─────────────────────────────────────────────────────┐
│                  TODAY'S OVERVIEW                   │
├─────────────────────────────────────────────────────┤
│  Total Sales: 15,234,500 RWF  │  Transactions: 847 │
│  Avg Basket: 17,987 RWF       │  Members Served: 623│
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              BRANCH PERFORMANCE                     │
├─────────────────────────────────────────────────────┤
│  Branch      │  Sales      │  Trans │  Stock Health│
│  KANOMBE     │  2,345,000  │  145   │  ████████ 85%│
│  KACYIRU     │  1,987,000  │  112   │  ██████░░ 72%│
│  HUYE        │  1,456,000  │  89    │  █████░░░ 65%│
│  ...                                                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    ALERTS                           │
├─────────────────────────────────────────────────────┤
│  ⚠️ 23 products low stock                          │
│  ⚠️ 12 products expiring within 7 days            │
│  ⚠️ 3 pending transfer requests                   │
│  ⚠️ 2 contracts expiring this month               │
└─────────────────────────────────────────────────────┘
```

### Branch Dashboard
```
┌─────────────────────────────────────────────────────┐
│            [BRANCH NAME] - TODAY                    │
├─────────────────────────────────────────────────────┤
│  Sales: 2,345,000 RWF  │  Transactions: 145        │
│  Cash Collected: 2,345,000 RWF                     │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                 STOCK ALERTS                        │
├─────────────────────────────────────────────────────┤
│  🔴 Out of Stock: 5 products                       │
│  🟡 Low Stock: 18 products                         │
│  🟠 Expiring Soon: 8 products                      │
└─────────────────────────────────────────────────────┘
```

---

## Report Access Rules

### By Role
| Role | Reports Accessible |
|------|-------------------|
| Seller | Own transactions only |
| Cashier | Shift reports, daily cash |
| Store Keeper | Stock reports for branch |
| Branch Manager | All branch reports |
| Stock Manager | All stock reports |
| Finance Officer | All financial reports |
| Procurement | Supplier reports |
| Auditor | All reports |
| IT Admin | System reports |
| Director | All reports |

### Rules:
- [ ] Branch users see only their branch data
- [ ] HQ users can filter by branch or see all
- [ ] Sensitive reports require higher permissions
- [ ] Export to Excel/PDF available

---

## Report Scheduling

### Automated Reports
| Report | Schedule | Recipients |
|--------|----------|------------|
| Daily Sales Summary | 6 AM next day | All managers |
| Weekly Stock Report | Monday 8 AM | Stock Manager |
| Monthly Revenue | 1st of month | Finance, DG |
| Expiring Products | Daily 7 AM | Stock Manager |

### Rules:
- [ ] Email delivery for scheduled reports
- [ ] Dashboard auto-refresh (configurable interval)
- [ ] Historical data retention: 7 years minimum

---

## Audit Requirements

### What Must Be Logged
- All transactions (sales, returns)
- Stock movements
- Price changes
- User actions (login, logout, changes)
- Approvals and rejections
- System errors

### Audit Report Contents
- Date/time
- User who performed action
- Action type
- Before/after values
- IP address / terminal

### Rules:
- [ ] Audit logs cannot be modified or deleted
- [ ] Audit data retained for 7+ years
- [ ] Accessible to Auditor role only
