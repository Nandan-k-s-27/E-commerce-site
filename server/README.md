Server (Express)

Run (Windows PowerShell):
cd "C:\Users\Nagashree K S\Downloads\E-commerce_site\server";
npm install;
npm run dev

Endpoints:
- GET /api/products
- GET /api/products/:id

Notes:
- For demo, data is in-memory in index.js. To connect to MongoDB Atlas, replace data logic and set MONGODB_URI in .env
Using MongoDB Atlas:
1. Copy `.env.example` to `.env` in the `server` folder and replace `<db_password>` with your password and set a `myDatabase` name.
	Example value for `MONGODB_URI`:
	mongodb+srv://smartmeet_user:<db_password>@smartmeetcluster.cjvjdxe.mongodb.net/myDatabase?retryWrites=true&w=majority
2. Install deps: `npm install`
3. Seed sample products: `npm run seed` (this will insert sample products into your configured database)
4. Start server: `npm run dev` or `npm start`

If `.env` is not present or the connection fails, the server falls back to an in-memory product list for demo purposes.
