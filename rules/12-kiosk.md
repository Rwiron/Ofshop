# Kiosk (Self-Checkout) Rules

## Concept Overview

**Trust-Based Self-Checkout** - Members scan their own items, pay, and leave with receipt. No exit verification required.

### Why Trust Works for AFOS
| Factor | Reason |
|--------|--------|
| Known Members | Registered military/police, not random public |
| Traceable | Every purchase linked to Service Number |
| Reputation | Military values honor and discipline |
| Consequences | If caught stealing = career damage |
| Community | Small community, word spreads |
| Future | Salary deduction makes recovery easy |

---

## Kiosk Flow

```
┌─────────────────────────────────────────────────────┐
│                  KIOSK FLOW                         │
└─────────────────────────────────────────────────────┘

    Member enters shop
           │
           ▼
    Picks products from shelves
           │
           ▼
    Goes to KIOSK screen
           │
           ▼
    ┌─────────────────────┐
    │ 1. Identify self    │
    │ 2. Scan items       │
    │ 3. Review cart      │
    │ 4. Pay              │
    │ 5. Get receipt      │
    └─────────────────────┘
           │
           ▼
    Member leaves with receipt
```

---

## Kiosk Screens

### Screen 1: Welcome / Identify
```
┌─────────────────────────────────────┐
│        AFOS Self-Checkout           │
│                                     │
│   Please identify yourself:         │
│                                     │
│   Service Number: [____________]    │
│                                     │
│            ── OR ──                 │
│                                     │
│   [Scan Member Card]                │
│                                     │
│            ── OR ──                 │
│                                     │
│   National ID: [____________]       │
│                                     │
└─────────────────────────────────────┘
```

### Screen 2: Member Confirmation
```
┌─────────────────────────────────────┐
│                                     │
│   ┌──────────┐                      │
│   │  PHOTO   │  SGT Kagame Peter    │
│   │          │  RDF-12345           │
│   └──────────┘  KANOMBE Branch      │
│                                     │
│   Quota Remaining: 115,000 RWF      │
│   Quota Period: Dec 1-31, 2024      │
│                                     │
│   [This is me - Start]   [Cancel]   │
│                                     │
└─────────────────────────────────────┘
```

### Screen 3: Scan Items
```
┌─────────────────────────────────────┐
│   Scan your items                   │
│   ════════════════════════════════  │
│                                     │
│   #  Item                    Price  │
│   ─────────────────────────────────│
│   1  Inyange Milk 500ml        850  │
│   2  Bread White Loaf          600  │
│   3  Sugar 1kg               1,500  │
│   4  Rice 5kg                7,500  │
│   5  Soap 4-pack             2,200  │
│   ─────────────────────────────────│
│   Items: 5         TOTAL:  12,650  │
│                                     │
│   [Search Product]  [Remove Item]   │
│                                     │
│   [Continue Scanning]  [Pay Now →]  │
│                                     │
└─────────────────────────────────────┘
```

### Screen 3b: Product Search (No Barcode)
```
┌─────────────────────────────────────┐
│   Search Product                    │
│                                     │
│   Type name: [cooker________]       │
│                                     │
│   Results:                          │
│   ┌─────────────────────────────┐   │
│   │ 55*55 Electric Cooker       │   │
│   │ Price: 181,865 RWF          │   │
│   │ [Add to Cart]               │   │
│   ├─────────────────────────────┤   │
│   │ 50*50 Gas Cooker            │   │
│   │ Price: 156,000 RWF          │   │
│   │ [Add to Cart]               │   │
│   └─────────────────────────────┘   │
│                                     │
│   [Back to Scanning]                │
│                                     │
└─────────────────────────────────────┘
```

### Screen 4: Payment Selection
```
┌─────────────────────────────────────┐
│                                     │
│   Total Amount: 12,650 RWF          │
│                                     │
│   Select Payment Method:            │
│                                     │
│   ┌───────────┐   ┌───────────┐    │
│   │           │   │           │    │
│   │   CASH    │   │   MOMO    │    │
│   │           │   │           │    │
│   └───────────┘   └───────────┘    │
│                                     │
│   ┌───────────┐   ┌───────────┐    │
│   │  AIRTEL   │   │   CARD    │    │
│   │  MONEY    │   │ (Future)  │    │
│   └───────────┘   └───────────┘    │
│                                     │
│   [← Back to Cart]                  │
│                                     │
└─────────────────────────────────────┘
```

### Screen 4a: Cash Payment
```
┌─────────────────────────────────────┐
│                                     │
│   Cash Payment                      │
│                                     │
│   Total Due:     12,650 RWF         │
│                                     │
│   Insert cash into slot below       │
│   ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼        │
│                                     │
│   Inserted:      15,000 RWF         │
│   Change Due:     2,350 RWF         │
│                                     │
│   [Complete Payment]                │
│                                     │
│   Change will dispense below        │
│                                     │
└─────────────────────────────────────┘
```

### Screen 4b: Mobile Money Payment
```
┌─────────────────────────────────────┐
│                                     │
│   Mobile Money Payment              │
│                                     │
│   Total: 12,650 RWF                 │
│                                     │
│   Phone Number: 078XXXXXXX          │
│   (From your profile)               │
│                                     │
│   [Send Payment Request]            │
│                                     │
│   ─────────────────────────────     │
│   A payment request will be sent    │
│   to your phone. Please approve     │
│   the transaction.                  │
│                                     │
│   Waiting for confirmation...       │
│   ⏳                                │
│                                     │
└─────────────────────────────────────┘
```

### Screen 5: Payment Complete
```
┌─────────────────────────────────────┐
│                                     │
│           ✅ SUCCESS!               │
│                                     │
│   Payment received: 12,650 RWF      │
│                                     │
│   Receipt printing...               │
│   🖨️ ████████████░░░░              │
│                                     │
│   ─────────────────────────────     │
│   Items purchased: 5                │
│   Amount paid: 12,650 RWF           │
│   ─────────────────────────────     │
│   Quota remaining: 102,350 RWF      │
│   ─────────────────────────────     │
│                                     │
│   Please take your receipt.         │
│   Thank you for shopping at AFOS!   │
│                                     │
│   [Done - Next Customer]            │
│                                     │
└─────────────────────────────────────┘
```

---

## Kiosk Rules

### Member Identification
- [ ] Member MUST identify before scanning items
- [ ] Identification by: Service Number, National ID, or Member Card
- [ ] System shows photo for self-verification
- [ ] System shows remaining quota
- [ ] Session timeout: 5 minutes of inactivity

### Scanning Items
- [ ] Scan barcode using built-in scanner
- [ ] If no barcode: use Search function
- [ ] Each scan adds 1 unit (can change quantity)
- [ ] Running total displayed
- [ ] Can remove items from cart
- [ ] System checks stock availability
- [ ] System checks quota limit

### Quota Enforcement
- [ ] Cannot add items if quota exceeded
- [ ] Warning when approaching quota limit (80%)
- [ ] Clear message if blocked by quota

### Payment
- [ ] Cash: Accept notes, dispense change
- [ ] Mobile Money: Send request to member's registered phone
- [ ] Payment must complete before receipt prints
- [ ] Failed payment: Cart saved, can retry

### Receipt
- [ ] Always print paper receipt
- [ ] Receipt shows: Items, prices, total, payment method
- [ ] Receipt shows: Quota remaining
- [ ] Receipt has QR code (for digital verification if needed)

---

## Hardware Requirements

### Per Kiosk Station
| Component | Specification | Purpose |
|-----------|---------------|---------|
| Touch Screen | 15-22 inch | User interface |
| Barcode Scanner | USB/Built-in | Scan products |
| Receipt Printer | Thermal 80mm | Print receipts |
| Cash Acceptor | Notes + coins | Cash payment |
| Cash Dispenser | Notes + coins | Give change |
| Card Reader (Future) | NFC/Chip | Card payments |
| Network | LAN/WiFi | Connect to server |

### Optional
| Component | Purpose |
|-----------|---------|
| Camera | Session recording (if needed later) |
| Speaker | Audio feedback |
| Customer display | Show items being scanned |

---

## Kiosk Placement

### Per Branch
| Branch Size | Kiosks Recommended |
|-------------|-------------------|
| Small (< 50 trans/day) | 1-2 kiosks |
| Medium (50-150 trans/day) | 2-3 kiosks |
| Large (> 150 trans/day) | 4+ kiosks |

### Layout
```
┌─────────────────────────────────────────┐
│             SHOP FLOOR                  │
│                                         │
│   [Shelves with products]               │
│                                         │
│   ═══════════════════════════════════   │
│                                         │
│   ┌───────┐ ┌───────┐ ┌───────┐        │
│   │KIOSK 1│ │KIOSK 2│ │KIOSK 3│        │
│   └───────┘ └───────┘ └───────┘        │
│                                         │
│            ┌─────────────┐              │
│            │ HELP DESK   │              │
│            │ (1 staff)   │              │
│            └─────────────┘              │
│                                         │
│   ═══════════════════════════════════   │
│              EXIT DOOR                  │
└─────────────────────────────────────────┘
```

---

## Staff Role at Kiosk Area

### Help Desk Staff (1 per shift)
- [ ] Assist members with kiosk issues
- [ ] Help find products without barcode
- [ ] Handle payment problems
- [ ] Refill receipt paper, cash
- [ ] NOT checking receipts at exit

---

## Error Handling

### Common Issues

| Issue | System Response |
|-------|-----------------|
| Barcode not found | Prompt to search by name |
| Item out of stock | Show message, suggest alternative |
| Quota exceeded | Block item, show remaining quota |
| Payment failed | Retry option, cart preserved |
| Printer out of paper | Alert staff, wait |
| Network offline | Queue transactions, sync later |

---

## Monitoring (Background)

### Anomaly Detection
System flags for review (NOT accusation):
- [ ] Member's average items per visit drops significantly
- [ ] Member's average spend drops but visit frequency same
- [ ] Branch stock shrinkage increases
- [ ] Specific products disappearing faster than sales

### Reports
- [ ] Kiosk usage statistics
- [ ] Payment method breakdown
- [ ] Peak hours / wait times
- [ ] Error frequency

---

## Future Enhancements

| Feature | Description |
|---------|-------------|
| Mobile App Scan | Scan with phone, pay at kiosk |
| Pre-order | Order online, pickup at kiosk |
| Express Lane | < 5 items fast checkout |
| Loyalty Points | Earn points on purchases |
| Digital Receipt | Email/SMS receipt option |

---

## Implementation Priority

| Phase | Features |
|-------|----------|
| Phase 1 | Basic kiosk: ID, scan, cash payment, receipt |
| Phase 2 | Add Mobile Money payment |
| Phase 3 | Add search for no-barcode items |
| Phase 4 | Analytics and monitoring |
| Phase 5 | Mobile app integration |
