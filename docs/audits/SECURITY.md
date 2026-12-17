# Security Audit

- Protected backend endpoints require a valid Firebase ID token (`Authorization: Bearer <token>`) and scope queries by `userId`.
- CORS is restricted via `allowedOrigins` in `Backend/server.js`.
- `.env` files are ignored by Git; use `.env.example` for placeholder keys.
- Future improvements: add API rate limiting and stricter input validation on all write routes.
