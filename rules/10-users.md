# User & Security Rules

## User Types

### System Users (Staff)
People who operate the system - sellers, managers, admins.

### Members
Customers who shop - have limited self-service access (future app).

---

## User Registration

### Required Fields
| Field | Required | Description |
|-------|----------|-------------|
| Username | Yes | Unique login name |
| Full Name | Yes | Real name |
| Email | Yes | For notifications |
| Phone | Yes | For contact |
| Role | Yes | What they can do |
| Branch | Yes | Where they work |
| Password | Yes | Initial password |

### Rules:
- [ ] Username must be unique
- [ ] Email must be unique
- [ ] Password minimum 8 characters
- [ ] Initial password must be changed on first login
- [ ] Only admin can create users

---

## Roles & Permissions

### Role Definitions

| Role | Level | Description |
|------|-------|-------------|
| SELLER | Branch | Create sales at POS |
| CASHIER | Branch | Handle payments, shift close |
| STORE_KEEPER | Branch | Manage branch stock |
| BRANCH_MANAGER | Branch | Full branch control |
| STOCK_MANAGER | HQ | Stock transfers, distribution |
| PROCUREMENT | HQ | Suppliers, contracts, PO |
| FINANCE | HQ | Pricing, payments, reports |
| AUDITOR | HQ | View all, audit |
| OPERATIONS | HQ | Day-to-day operations |
| IT_ADMIN | HQ | System administration |
| DIRECTOR | HQ | Full access |

### Permission Matrix

| Permission | SELLER | CASHIER | STORE_KEEPER | BRANCH_MGR | HQ_STOCK | HQ_FINANCE | ADMIN |
|------------|--------|---------|--------------|------------|----------|------------|-------|
| **SALES** |
| Create sale | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Void sale | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Process return | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ |
| View sales | Own | Own | ❌ | Branch | All | All | All |
| **STOCK** |
| View stock | Branch | Branch | Branch | Branch | All | All | All |
| Receive delivery | ❌ | ❌ | Main | ❌ | ✅ | ❌ | ✅ |
| Request transfer | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ✅ |
| Approve transfer | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Stock adjustment | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ |
| **PRODUCTS** |
| View products | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Create product | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Edit product | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Change price | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **MEMBERS** |
| View members | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Register member | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Edit member | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Change status | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **SUPPLIERS** |
| View suppliers | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Manage contracts | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Create PO | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| **REPORTS** |
| Branch reports | ❌ | ❌ | Branch | Branch | All | All | All |
| Financial reports | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| All reports | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **ADMIN** |
| Manage users | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| System config | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| View audit logs | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |

---

## Branch Assignment

### Rules:
- [ ] Every user assigned to ONE branch (or HQ)
- [ ] Branch users can only access their branch data
- [ ] HQ users can access all branches
- [ ] Branch can be changed (transfer)

---

## Password Policy

### Requirements
| Rule | Value |
|------|-------|
| Minimum length | 8 characters |
| Uppercase required | Yes (at least 1) |
| Lowercase required | Yes (at least 1) |
| Number required | Yes (at least 1) |
| Special char required | Optional |
| Password expiry | 90 days |
| Password history | Cannot reuse last 5 |

### Rules:
- [ ] Password never stored in plain text (hashed)
- [ ] Password reset requires admin or self-service
- [ ] Failed login lockout after 5 attempts
- [ ] Lockout duration: 30 minutes

---

## Session Management

### Rules:
- [ ] Session timeout: 30 minutes of inactivity
- [ ] One session per user (or configurable)
- [ ] Logout on browser close (optional)
- [ ] Force logout available for admin

---

## Authentication

### Current
- Username + Password

### Future Options
- Two-factor authentication (SMS/Email code)
- Biometric (fingerprint at POS)
- Single Sign-On (if integrated with other systems)

---

## Audit Logging

### What's Logged
| Event | Logged Data |
|-------|-------------|
| Login | User, time, IP, success/fail |
| Logout | User, time |
| Create record | User, time, what was created |
| Edit record | User, time, before/after values |
| Delete record | User, time, what was deleted |
| Approval | User, time, what was approved |
| Password change | User, time |
| Permission change | Admin, user affected, changes |

### Rules:
- [ ] All significant actions logged
- [ ] Logs immutable (cannot be modified)
- [ ] Logs retained for 7+ years
- [ ] Only authorized users can view logs

---

## User Status

| Status | Can Login? | Description |
|--------|------------|-------------|
| ACTIVE | ✅ Yes | Normal user |
| INACTIVE | ❌ No | Disabled account |
| LOCKED | ❌ No | Too many failed logins |
| PENDING | ❌ No | Awaiting activation |

### Rules:
- [ ] Only admin can change status
- [ ] Locked accounts auto-unlock after timeout
- [ ] Inactive accounts remain for history
