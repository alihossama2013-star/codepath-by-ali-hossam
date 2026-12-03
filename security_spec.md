# CodePath Security Specification (Phase 0)

## 1. Data Invariants
1. **Default-Deny Catch-All**: All unspecified Firestore paths (`/{document=**}`) MUST deny all reads and writes.
2. **Public Secrecy (Zero Blanket Reads / Zero Unauthenticated Writes)**: Unauthenticated requests (`request.auth == null`) and unverified accounts (`email_verified != true`) CANNOT read, list, create, update, or delete any Firestore document.
3. **Strict PII & Record Isolation**: A signed-in, verified learner can ONLY `get`, `create`, and `update` their own `/users/{userId}` document and `/users/{userId}/drafts/{draftId}` sub-documents where `userId == request.auth.uid`. Normal learners CANNOT list `/users` or inspect any other user's document.
4. **Owner-Only Global Database Access**: Only the verified owner account (`alihossama2013@gmail.com` with `request.auth.token.email_verified == true`, or a Console-provisioned `/admins/{uid}` record) can `list` `/users` and inspect any learner's `/users/{userId}` or `/users/{userId}/drafts/{draftId}` records.
5. **Anti-Privilege-Escalation**: Client writes to `/admins/{uid}` are forbidden (`allow list, create, update, delete: if false`). On `/users/{userId}`, `role` is locked to `'learner'` and immutable after creation.
6. **Master Gate Integrity**: `/users/{userId}/drafts/{draftId}` creation and updates require the parent `/users/{userId}` document to exist via `exists()`.
7. **Temporal & Ownership Immutability**: `createdAt` must equal `request.time` on creation and never change on update; `updatedAt` must equal `request.time`; `uid` is immutable and must match `request.auth.uid`.
8. **Strict Schema & Resource Poisoning Guard**: Document IDs must match `^[a-zA-Z0-9_\-]+$` (max 128 chars), every string has explicit `.size()` limits, every list has explicit `.size()` limits plus first-element type validation, and ghost/shadow fields are blocked with `keys().hasAll(...)` and `keys().hasOnly(...)` / `affectedKeys().hasOnly(...)`.

---

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)

1. **Unauthenticated Read (`get` / `list` on `/users`)**: Guest (`auth == null`) attempts to read or list `/users`.
2. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts to create `/users/{uid}`.
3. **Email Spoofing Admin Bypass**: Attacker with `email: 'alihossama2013@gmail.com'` and `email_verified: false` attempts to list `/users`.
4. **Cross-Tenant PII Snooping**: Verified User A (`uid: "user_a"`) attempts to `get` `/users/user_b`.
5. **Client-Side Collection Scraping (`list` `/users`)**: Verified User A (`uid: "user_a"`) attempts to run `getDocs(collection(db, 'users'))`.
6. **Self-Assigned Admin Role**: Verified User A sends `{ ..., role: "admin" }` when creating `/users/user_a` or tries writing `/admins/user_a`.
7. **Shadow / Ghost Field Injection**: Verified User A includes `{ ..., isVerified: true }` or `{ ..., unlockedAllCourses: true }` in `/users/user_a` create/update.
8. **Identity Spoofing**: Verified User A attempts to create `/users/user_a` with `uid: "user_b"` or change `uid` on update.
9. **Client Timestamp Forgery**: Verified User A sets `createdAt` or `updatedAt` to a past/future client timestamp (`'2020-01-01T00:00:00Z'`) instead of `request.time`, or mutates `createdAt` on update.
10. **ID Poisoning / Oversized Payload**: Verified User A creates `/users/user_a/drafts/bad..id$$$` or sends a 200KB string in `playgroundCode.html` (exceeding 40,000-char limit) or >300 items in `completedLessons`.
11. **Orphaned Subcollection Write**: Verified User A attempts to create `/users/user_a/drafts/grad-html` before `/users/user_a` exists.
12. **Subcollection Cross-User List / Array Poisoning**: Verified User A updates `progress.completedLessons` with `[12345]` (non-string array element) or tries to list `/users/user_b/drafts`.
