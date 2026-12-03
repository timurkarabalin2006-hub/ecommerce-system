# E-Commerce Web Service (Assignment 2)

Node.js + Express + MongoDB Atlas RESTful web service with a lightweight HTML/JS API testing interface.

## Prerequisites
- Node.js v18+ (tested on v22.19.0)
- `.env` configured with `MONGODB_URI` pointing to MongoDB Atlas

## Quick Start

1. **Install dependencies** (if not already installed):
   ```powershell
   npm install
   ```
2. **Start the Node.js server**:
   ```powershell
   npm start
   ```
3. **Open the Testing UI**:
   Visit [http://localhost:3000](http://localhost:3000) in your browser.
4. **Run automated REST API tests**:
   ```powershell
   npm test
   ```

## Testing Environment
- **Web Browser:** Tested in **Yandex Browser** (Chromium-based) at `http://localhost:3000`
- **Automated REST Client:** `tests/api-test.mjs` (Node.js `fetch` + `assert`)

## REST API Endpoints
- `GET /api/health` — Service health check
- `GET/POST /api/customers`, `GET/PUT/DELETE /api/customers/:id`
- `GET/POST /api/employees`, `GET/PUT/DELETE /api/employees/:id`, `PATCH /api/employees/:id/role`
- `GET/POST /api/products`, `GET/PUT/DELETE /api/products/:id`, `PATCH /api/products/:id/inventory`
- `GET/POST /api/orders`, `GET/DELETE /api/orders/:id`, `PATCH /api/orders/:id/status`
