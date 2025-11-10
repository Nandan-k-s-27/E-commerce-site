E-Commerce Website — Technical Documentation

Overview
- Goal: Build an e-commerce web app that allows users to browse products, view details, and manage a shopping cart.
- Stack (from image):
  - Frontend: React.js (Vite) + React Router
  - Backend: Node.js + Express
  - Database: MongoDB Atlas (placeholder in this scaffold)

Architecture
- Client (React): SPA with routes:
  - / : Product listing
  - /product/:id : Product details
  - /cart : Shopping cart
- Server (Express): REST API exposing /api/products and /api/products/:id. Cart is client-side state.

Data Flow
- Client fetches product list and details from Express API.
- Cart state is managed in React Context and persisted to localStorage.

API Contract
- GET /api/products -> [{ id, title, price, description, image, stock }]
- GET /api/products/:id -> { id, title, price, description, image, stock }

Dev & Run
- Backend: cd server; npm install; npm run dev (uses nodemon)
- Frontend: cd client; npm install; npm run dev (Vite)

MongoDB Atlas (setup)
- Copy `server/.env.example` to `server/.env` and replace `<db_password>` with your Atlas user's password and set the database name.
- Example connection string from image / user: `mongodb+srv://smartmeet_user:<db_password>@smartmeetcluster.cjvjdxe.mongodb.net/`
- After setting `.env`, run in `server`:
  - `npm install`
  - `npm run seed` (inserts sample products into your Atlas DB)
  - `npm run dev`

The server will attempt to connect to MongoDB when it starts; if the connection fails or no MONGODB_URI is provided it falls back to an in-memory product list so the frontend still works for demos.

Production Notes
- Replace in-memory store with MongoDB Atlas. Use MONGODB_URI environment variable.
- Add authentication (JWT) for user accounts and orders.
- Add server-side cart & order endpoints.

Testing & CI
- Add frontend unit tests (Vitest + React Testing Library) and backend tests (Jest/supertest).
- Create GitHub Actions to run lint/tests and deploy.

Security & Performance
- Validate and sanitize inputs on server.
- Use rate-limiting and helmet for Express.
- Serve static build from CDN for frontend in production.

Future Enhancements
- Product search and filters
- Pagination and lazy-loading images
- Checkout flow and payment integration
- Admin UI for product management

