# Member Management Rules

## Member Registration

### Required Information
| Field | Required | Description |
|-------|----------|-------------|
| Service Number | Yes | Unique military/police ID |
| National ID | Yes | Rwanda NID |
| Full Name | Yes | As per official documents |
| Member Type | Yes | RDF, RNP, RCS, etc. |
| Unit/Station | Yes | Where they serve |
| Phone Number | Yes | For contact |
| Photo | Recommended | For identification at POS |
| Family Size | Yes | Number of family members |

### Rules:
- [ ] Service Number must be UNIQUE in system
- [ ] National ID must be UNIQUE in system
- [ ] Member can be identified by EITHER Service Number OR National ID
- [ ] New members start with status "Active"
- [ ] Only authorized staff can register new members

---

## Member Status

| Status | Can Shop? | Description |
|--------|-----------|-------------|
| **Active** | ✅ Yes | Normal active member |
| **Suspended** | ❌ No | Temporarily suspended (can be reactivated) |
| **Retired** | ❌ No | No longer in service |
| **Deceased** | ❌ No | Member passed away |
| **Dismissed** | ❌ No | Terminated from service |
| **Deserted** | ❌ No | Deserted from service |
| **Shoplifter** | ❌ No | Caught stealing - banned |

### Status Change Rules:
- [ ] Only authorized HQ staff can change status
- [ ] Status change requires reason and approval
- [ ] Status change is logged with timestamp and user
- [ ] When member becomes inactive, family access also stops

---

## Family Members

### Who Can Be Registered as Family?
| Relation | Allowed | Rules |
|----------|---------|-------|
| Spouse | ✅ Yes | One spouse per member |
| Child | ✅ Yes | Must meet age requirement |
| Parent | ❓ TBD | To be decided |
| Sibling | ❌ No | Not allowed |

### Family Registration
| Field | Required | Description |
|-------|----------|-------------|
| Full Name | Yes | As per documents |
| National ID | Yes | Rwanda NID |
| Relation | Yes | Spouse, Son, Daughter |
| Date of Birth | Yes | For age verification |
| Photo | Recommended | For identification |

### Rules:
- [ ] Family members are linked to ONE primary member
- [ ] Family can shop on behalf of primary member
- [ ] Family purchases count against PRIMARY member's quota
- [ ] If primary member is inactive, family cannot shop
- [ ] Children have MINIMUM AGE to shop alone (configurable, e.g., 16 years)

---

## Member Identification at POS

### Methods (in order of preference)
1. **Scan Member Card** - If member has card with barcode/QR
2. **Enter Service Number** - Type in service number
3. **Enter National ID** - Type in NID
4. **Search by Name** - Last resort, requires careful verification

### Verification Process
```
1. Identify member (scan or enter ID)
2. System shows: Name, Photo, Status, Quota remaining
3. Seller verifies photo matches person
4. If family member shopping: select family member from list
5. Proceed to sale
```

### Rules:
- [ ] EVERY sale must be linked to a member
- [ ] No anonymous sales allowed
- [ ] Seller must verify identity (photo match)
- [ ] If family member: must select which family member
- [ ] System must check member status before allowing sale

---

## Member Balance (Future - Credit System)

### If credit is allowed in future:
- [ ] Member has a credit limit
- [ ] Purchases reduce available credit
- [ ] Monthly salary deduction replenishes credit
- [ ] Cannot purchase if credit exceeded

### Current System:
- [ ] Cash payment only
- [ ] No credit tracking needed yet
- [ ] Prepare data model for future credit
