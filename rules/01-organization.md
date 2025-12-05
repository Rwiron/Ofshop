# Organization Structure

## Member Types (Who Can Shop)

| ID | Code | Name | Description |
|----|------|------|-------------|
| 1 | RDF | Rwanda Defence Force | Military personnel |
| 2 | RNP | Rwanda National Police | Police officers |
| 3 | RCS | Rwanda Correctional Service | Prison/correctional staff |
| 4 | UNIT | Military Units | Unit-level accounts |
| 5 | OTHER | Other Legitimate | Other approved personnel |

### Rules:
- [ ] Only registered members of these types can shop
- [ ] Member type determines base quota allowance
- [ ] Member type may affect available products (future)

---

## Branches

### Main Stock (Central Warehouse)
- **Code**: MSK
- **Location**: Kanombe (HQ)
- **Function**: Receives from suppliers, distributes to branches
- **Staff**: Warehouse Manager, Stock Keepers

### Shop Branches (17 Locations)

| Code | Name | Region |
|------|------|--------|
| KAN | KANOMBE | Kigali |
| KAC | KACYIRU | Kigali |
| KIC | KICUKIRO | Kigali |
| RBV | RUBAVU | Western |
| KAR | KARONGI | Western |
| RUS | RUSIZI | Western |
| HUY | HUYE | Southern |
| MHG | MUHANGA | Southern |
| NGO | NGOMA | Eastern |
| RWA | RWAMAGANA | Eastern |
| BUG | BUGESERA | Eastern |
| NGT | NYAGATARE | Northeast |
| NAS | NASHO | Northeast |
| GIC | GICUMBI | Northern |
| MUK | MUKAMIRA | Northern |
| MUS | MUSANZE | Northern |
| KAM | KAMI | Other |

### Rules:
- [ ] Each branch operates independently for daily sales
- [ ] All stock transfers must go through Main Stock OR be approved by HQ
- [ ] Branch can only sell products in their stock
- [ ] Members can shop at ANY branch (not restricted)

---

## Staff Roles

### Branch Level

| Role | Responsibilities |
|------|------------------|
| **Branch Manager** | Overall branch operations, approvals, reports |
| **Store Keeper** | Receive stock, manage inventory, request stock |
| **Seller** | Serve customers, scan products, create sales |
| **Cashier** | Handle payments, close shift, cash reconciliation |

### HQ Level

| Role | Responsibilities |
|------|------------------|
| **Stock Manager** | Approve transfers, redistribute stock, monitor levels |
| **Procurement Officer** | Manage suppliers, contracts, purchase orders |
| **Finance Officer** | Payments, pricing, financial reports |
| **Operations Manager** | Daily operations oversight |
| **Auditor** | Audit transactions, investigate discrepancies |
| **IT Administrator** | System administration, user management |
| **Director General (DG)** | Executive oversight, major approvals |

### Rules:
- [ ] Each user has exactly ONE primary role
- [ ] User is assigned to exactly ONE branch (or HQ)
- [ ] Permissions are based on role
- [ ] HQ roles can view ALL branches
- [ ] Branch roles can only see their own branch

---

## Departments (HQ)

| Department | Functions |
|------------|-----------|
| Operations | Day-to-day management, branch coordination |
| Procurement | Supplier management, purchasing |
| Finance | Accounting, payments, pricing |
| Warehouse | Main stock management |
| IT | System support |
| Management | Executive decisions |
