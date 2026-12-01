# SkillSphere AI — Security Controls

1. **Password Hashing:** `bcryptjs` with configurable `BCRYPT_SALT_ROUNDS`.
2. **Token Security:** Short-lived JWT access tokens + separate refresh token secret.
3. **RBAC:** `authorizeRoles(...)` middleware restricts trainer, recruiter, and admin actions.
4. **Input Validation:** Zod schemas validate every request body before reaching business logic.
5. **HTTP Hardening:** Helmet security headers, strict CORS origin, and `express-rate-limit`.
6. **Code Execution Isolation:** Arbitrary user code from the Coding Playground is never `eval()`'d or executed inside the Express Node.js process.
7. **Auditability:** Admin moderation actions emit records to `AuditLog`.
