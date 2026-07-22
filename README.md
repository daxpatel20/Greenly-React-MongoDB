# Greenly React + MongoDB

## Run project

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
