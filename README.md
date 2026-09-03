# Greenly React + MongoDB

## Run project

npm install
npm start
http://localhost:5000

1. Start MongoDB on your computer.
2. Open this project folder in VS Code terminal.
3. Run:

```bash
npm i
node index.js
```

4. Open `http://localhost:5000`

The React frontend is automatically built during `npm i`. Cart, wishlist, addresses, orders, and account data are stored in MongoDB. The project does not use localStorage.

## Testimonial feature

- Six sample testimonials are automatically added to MongoDB the first time the project starts.
- Testimonials are loaded through the Express API.
- Logged-in users can submit their own rating, role, and testimonial message.
- Submitted testimonial data is stored in the `testimonials` MongoDB collection.

## Updated login-protected basket flow
- Visitors can browse Fruits and Vegetables without logging in.
- Pressing **Add** while logged out opens Login/Create Account first.
- After successful login/signup, the selected product is automatically added to the MongoDB-backed basket.
- Logged-in users see the first letter of their name in the header account avatar.
- The home hero now uses a bundled farm background image (`client/public/images/hero-farm.svg`), so no external image URL is required.

## Local run
1. Start MongoDB locally.
2. Copy `.env.example` to `.env` (optional for the default local MongoDB URL).
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:5000`.

If MongoDB is not running, the backend cannot start. The frontend now shows a clear server-connection message instead of only `Failed to fetch`.

## UI / Shopping behavior updates
- Header actions are ordered: Cart, Favourites, Profile.
- Cart and favourite count badges are hidden when the count is zero.
- Adding a product to cart requires login.
- Adding/removing a favourite requires login; if a guest clicks a heart, the selected product is saved after successful login.
- The All-products gallery starts with 8 products and Show More reveals 8 additional products per click.
