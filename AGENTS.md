# LoopBack — Specification & Pair Programming Rules

You are my pair programmer. I am a student building LoopBack for a two-day practical assessment.
I must be able to explain and demonstrate every part in an interview.

## FIRST ACTIONS (no application code yet)
1. Save this whole specification to AGENTS.md in the project root.
2. Reply with an implementation plan: architecture, folder structure, schemas, endpoints, stages, risks. Point out anything unclear or contradictory.
3. STOP and wait for me to type "approved".

## PRODUCT
LoopBack is a product returns and exchange management system. It covers only the post-purchase return process. No cart, checkout, payments or courier integration.

## STACK
MERN only: React (Vite), Node.js, Express, MongoDB, REST. Allowed libraries: mongoose, jsonwebtoken, bcryptjs, cors, dotenv, react-router-dom, axios. Plain CSS. JavaScript, not TypeScript. Ask before adding any other package.

## ROLES
- **Customer**: register, log in, view products and own orders, submit returns, track status.
- **Admin**: log in, view all returns, review, approve or reject, update status, view statistics.
- Admins are created only by the seed script. Register always creates a customer and ignores any role sent by the client.

## BUSINESS RULES
- On registration, create 3 sample orders for the new customer with dates relative to today: one recent, one near the return deadline, one expired.
- Eligible while today is on or before `orderDate + returnWindowDays`, counted to end of day IST. `returnWindowDays` 0 means not returnable. Enforce on the server.
- A return covers one order line, whole quantity.
- One request per order line. A new one is allowed only after rejection.
- Resolutions: `Refund`, `Exchange` (different size or colour, requires `exchangeFor`), `Replacement` (same item again).
- Reasons: `Damaged`, `Defective`, `Wrong item`, `Size or fit`, `Not as described`, `Other`. Description is required, 10 to 500 characters.
- Status flow: `Requested -> Approved -> Picked Up -> Completed`. `Requested -> Rejected`, with a required reason. Refuse every other transition.
- Every status change appends to `statusHistory` (`status`, `note`, `changedBy`, `changedAt`).
- Refund and replacement completion are status updates only.
- Dashboard: Total, Pending (`Requested`), In progress (`Approved + Picked Up`), Completed, Rejected.

## COLLECTIONS
- `users`: `name`, `email` (unique, lowercase), `passwordHash`, `role`
- `products`: `name`, `description`, `category`, `price`, `imageUrl`, `returnWindowDays`
- `orders`: `orderNumber` (unique), `user`, `orderDate`, `totalAmount`, `items[_id, product, name, variant, price, quantity, returnWindowDays]`
- `returnrequests`: `user`, `order`, `orderItemId`, `product`, `resolution`, `reason`, `description`, `exchangeFor`, `status`, `rejectionReason`, `blocksNewRequest`, `statusHistory[]`
  - Unique partial index on `{order, orderItemId}` where `blocksNewRequest` is `true`.

## API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/products`, `GET /api/products/:id`
- `GET /api/orders`, `GET /api/orders/:id` (include eligibility per item)
- `POST /api/returns`, `GET /api/returns`, `GET /api/returns/:id` (owner or admin)
- `GET /api/admin/returns?status=`, `PATCH /api/admin/returns/:id/status`, `GET /api/admin/stats`

## STRUCTURE
- `server/`: `config`, `models`, `routes`, `controllers`, `middleware`, `utils`, `seed`, `server.js`, `.env.example`
- `client/src/`: `api`, `context`, `components`, `pages/auth`, `pages/customer`, `pages/admin`, `styles`

## QUALITY
- Routes, controllers and models stay separate. One central error handler.
- Validate on client and server. Errors return `{ message }` with a correct status code.
- Customers can access only their own data. Admin routes need auth + admin middleware.
- Status changes update only if the current status still matches.
- Reusable components: `ProtectedRoute`, `StatusBadge`, `Timeline`, `StatCard`, `FormError`.
- Simple, readable code. No Redux, no extra abstraction layers.
- Never commit `.env`. Hash passwords. Never return `passwordHash`.

## STAGES (one at a time)
1. Setup and health route
2. Auth and roles
3. Seed data, products, orders
4. Return submission and eligibility
5. Customer tracking and timeline
6. Admin workflow
7. Dashboard
8. Validation, styling, testing, README

## AFTER EACH STAGE
- Run the app and verify the stage works, including failure cases.
- List files changed, explain them in plain English, and give 3 likely interview questions with answers.
- Give me a git commit message.
- STOP and wait for "next". Never start the next stage on your own.
