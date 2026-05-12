# NeuroForge AI Security Specification

## Data Invariants
1. A chat cannot exist without a valid owner (`userId`).
2. Messages must belong to a specific chat and inherit its owner's permissions.
3. Users cannot modify their own `role` or `credits` (system-only fields).
4. All messages must have a server-generated timestamp.
5. IDs must be valid alphanumeric strings.

## The "Dirty Dozen" Payloads (PERMISSION_DENIED expected)
1. **Identity Spoofing**: User A tries to create a chat for User B.
2. **Privilege Escalation**: User A tries to set their `role` to 'admin' during profile update.
3. **Credit Theft**: User tries to increment their `credits` manually.
4. **ID Poisoning**: User tries to create a document with a 2KB string as an ID.
5. **Shadow Update**: User tries to inject a `verified: true` field into a User profile.
6. **Orphaned Message**: User tries to create a message in a chat they don't own.
7. **Terminal State Break**: (Not applicable yet, but status updates would be locked).
8. **PII Leak**: Authenticated User B tries to 'get' User A's private profile.
9. **Blanket Read**: User tries to list all users in the system.
10. **Timestamp Fraud**: User tries to set a `createdAt` date in the past.
11. **Type Poisoning**: User tries to set `credits` to a string instead of a number.
12. **Collection Crawling**: User tries to list chats without filtering by their own `userId`.

## Red Team Conflict Report
| Collection | Identity Spoofing | State Shortcutting | Resource Poisoning |
| :--- | :--- | :--- | :--- |
| users | BLOCKED | BLOCKED | BLOCKED |
| chats | BLOCKED | N/A | BLOCKED |
| messages | BLOCKED | N/A | BLOCKED |
