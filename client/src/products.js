/* ============================================================
   PRODUCTS.JS — Product catalog for Greenly Market
   Each product: id, name, category (fruit/vegetable), price (₹ per unit),
   unit (kg/piece/bunch/dozen), image (emoji used as a stylized icon),
   rating, organic flag, deal (discount %), stock, description, tags
   ============================================================ */

export const CATEGORIES = [
  { key: "fruit",       label: "Fresh Fruits",     icon: "🍎", desc: "Sweet, seasonal, sun-ripened" },
  { key: "vegetable",   label: "Fresh Vegetables", icon: "🥦", desc: "Crisp, earthy, farm-cut" },
  { key: "leafy",       label: "Leafy Greens",     icon: "🥬", desc: "Iron-rich and tender" },
  { key: "exotic",      label: "Exotic Picks",     icon: "🥑", desc: "A little something special" },
  { key: "citrus",      label: "Citrus",           icon: "🍊", desc: "Zesty and vitamin-packed" },
  { key: "deal",        label: "Today's Deals",    icon: "🏷️", desc: "Limited-time price drops" },
];

export const PRODUCTS = [
  // ---------------- FRUITS ----------------
  { id: "f01", name: "Royal Gala Apple", category: "fruit", subcat: "fruit", price: 180, unit: "kg", icon: "🍎", rating: 4.7, reviews: 212, organic: true, deal: 10, stock: 42, desc: "Crisp, sweet apples grown in hill orchards. Great for snacking or baking.", tags: ["apple", "sweet", "crisp"] },
  { id: "f02", name: "Banana (Robusta)", category: "fruit", subcat: "fruit", price: 60, unit: "dozen", icon: "🍌", rating: 4.5, reviews: 340, organic: false, deal: 0, stock: 80, desc: "Soft, energy-rich bananas — a daily staple for breakfast and smoothies.", tags: ["banana", "soft", "energy"] },
  { id: "f03", name: "Alphonso Mango", category: "fruit", subcat: "fruit", price: 450, unit: "kg", icon: "🥭", rating: 4.9, reviews: 501, organic: true, deal: 0, stock: 25, desc: "The king of mangoes — fragrant, fiberless, and intensely sweet.", tags: ["mango", "sweet", "seasonal"] },
  { id: "f04", name: "Black Grapes", category: "fruit", subcat: "fruit", price: 120, unit: "kg", icon: "🍇", rating: 4.4, reviews: 156, organic: false, deal: 15, stock: 38, desc: "Juicy seedless black grapes, chilled and ready to eat.", tags: ["grapes", "seedless", "juicy"] },
  { id: "f05", name: "Strawberry", category: "fruit", subcat: "fruit", price: 220, unit: "box (200g)", icon: "🍓", rating: 4.6, reviews: 98, organic: true, deal: 0, stock: 20, desc: "Bright red, hand-picked strawberries — perfect with cream or in a smoothie.", tags: ["strawberry", "berry", "sweet"] },
  { id: "f06", name: "Watermelon", category: "fruit", subcat: "fruit", price: 35, unit: "kg", icon: "🍉", rating: 4.3, reviews: 145, organic: false, deal: 0, stock: 30, desc: "Refreshingly sweet and hydrating, the ultimate summer fruit.", tags: ["watermelon", "summer", "hydrating"] },
  { id: "f07", name: "Pomegranate", category: "fruit", subcat: "fruit", price: 160, unit: "kg", icon: "🍒", rating: 4.5, reviews: 88, organic: true, deal: 0, stock: 33, desc: "Ruby-red arils packed with antioxidants and a tangy-sweet crunch.", tags: ["pomegranate", "antioxidant"] },
  { id: "f08", name: "Papaya", category: "fruit", subcat: "fruit", price: 45, unit: "piece", icon: "🍈", rating: 4.1, reviews: 60, organic: false, deal: 0, stock: 28, desc: "Soft, mellow papaya — great for digestion and breakfast bowls.", tags: ["papaya", "soft"] },
  { id: "f09", name: "Pineapple", category: "fruit", subcat: "fruit", price: 70, unit: "piece", icon: "🍍", rating: 4.4, reviews: 71, organic: false, deal: 5, stock: 22, desc: "Tropical, tangy-sweet pineapple, hand-selected for ripeness.", tags: ["pineapple", "tropical"] },
  { id: "f10", name: "Kiwi", category: "fruit", subcat: "exotic", price: 25, unit: "piece", icon: "🥝", rating: 4.6, reviews: 64, organic: true, deal: 0, stock: 50, desc: "Tart and vitamin-C rich, with a vibrant green centre.", tags: ["kiwi", "exotic", "tart"] },
  { id: "f11", name: "Dragon Fruit", category: "fruit", subcat: "exotic", price: 140, unit: "piece", icon: "🐉", rating: 4.3, reviews: 30, organic: true, deal: 0, stock: 15, desc: "Mildly sweet, speckled flesh with a striking magenta skin.", tags: ["dragonfruit", "exotic"] },
  { id: "f12", name: "Avocado", category: "fruit", subcat: "exotic", price: 90, unit: "piece", icon: "🥑", rating: 4.5, reviews: 120, organic: true, deal: 0, stock: 40, desc: "Buttery and rich — perfect for toast, salads, or guacamole.", tags: ["avocado", "creamy"] },
  { id: "f13", name: "Orange (Nagpur)", category: "fruit", subcat: "citrus", price: 90, unit: "kg", icon: "🍊", rating: 4.5, reviews: 132, organic: false, deal: 0, stock: 55, desc: "Juicy, tangy-sweet oranges — great for fresh juice.", tags: ["orange", "citrus", "juice"] },
  { id: "f14", name: "Sweet Lime (Mosambi)", category: "fruit", subcat: "citrus", price: 70, unit: "kg", icon: "🍋", rating: 4.2, reviews: 47, organic: false, deal: 0, stock: 35, desc: "Mild and refreshing citrus, gentle on the stomach.", tags: ["sweetlime", "citrus"] },
  { id: "f15", name: "Lemon", category: "fruit", subcat: "citrus", price: 50, unit: "kg", icon: "🍋", rating: 4.4, reviews: 90, organic: false, deal: 0, stock: 60, desc: "Zesty everyday lemons for cooking, juice, and garnish.", tags: ["lemon", "citrus", "zesty"] },
  { id: "f16", name: "Guava", category: "fruit", subcat: "fruit", price: 55, unit: "kg", icon: "🍐", rating: 4.0, reviews: 40, organic: true, deal: 0, stock: 26, desc: "Fragrant and fibrous, a vitamin-C powerhouse.", tags: ["guava"] },
  { id: "f17", name: "Custard Apple", category: "fruit", subcat: "exotic", price: 130, unit: "kg", icon: "🍏", rating: 4.3, reviews: 22, organic: false, deal: 0, stock: 18, desc: "Creamy, custard-like pulp with a delicately sweet flavor.", tags: ["custardapple", "exotic"] },
  { id: "f18", name: "Litchi", category: "fruit", subcat: "fruit", price: 200, unit: "kg", icon: "🍑", rating: 4.6, reviews: 35, organic: false, deal: 20, stock: 12, desc: "Fragrant, juicy litchis — a short-season summer favorite.", tags: ["litchi", "seasonal"] },
  { id: "f19", name: "Cherry", category: "fruit", subcat: "exotic", price: 600, unit: "box (250g)", icon: "🍒", rating: 4.7, reviews: 18, organic: true, deal: 0, stock: 10, desc: "Plump, deep-red cherries with a perfect sweet-tart balance.", tags: ["cherry", "premium"] },
  { id: "f20", name: "Green Apple", category: "fruit", subcat: "fruit", price: 200, unit: "kg", icon: "🍏", rating: 4.4, reviews: 58, organic: false, deal: 0, stock: 30, desc: "Tart and crunchy — great in salads or eaten fresh.", tags: ["apple", "tart"] },

  // ---------------- VEGETABLES ----------------
  { id: "v01", name: "Tomato", category: "vegetable", subcat: "vegetable", price: 40, unit: "kg", icon: "🍅", rating: 4.3, reviews: 210, organic: false, deal: 0, stock: 90, desc: "Firm, vine-ripened tomatoes for curries, salads, and sauces.", tags: ["tomato"] },
  { id: "v02", name: "Onion", category: "vegetable", subcat: "vegetable", price: 35, unit: "kg", icon: "🧅", rating: 4.2, reviews: 180, organic: false, deal: 0, stock: 100, desc: "The everyday kitchen staple — pungent and long-lasting.", tags: ["onion"] },
  { id: "v03", name: "Potato", category: "vegetable", subcat: "vegetable", price: 30, unit: "kg", icon: "🥔", rating: 4.4, reviews: 245, organic: false, deal: 0, stock: 120, desc: "Versatile, starchy potatoes for fries, curries, and mash.", tags: ["potato"] },
  { id: "v04", name: "Carrot", category: "vegetable", subcat: "vegetable", price: 50, unit: "kg", icon: "🥕", rating: 4.5, reviews: 130, organic: true, deal: 0, stock: 70, desc: "Sweet, crunchy carrots — great raw, juiced, or roasted.", tags: ["carrot"] },
  { id: "v05", name: "Broccoli", category: "vegetable", subcat: "vegetable", price: 90, unit: "piece", icon: "🥦", rating: 4.3, reviews: 75, organic: true, deal: 0, stock: 36, desc: "Nutrient-dense florets, lightly earthy and great roasted.", tags: ["broccoli"] },
  { id: "v06", name: "Capsicum (Bell Pepper)", category: "vegetable", subcat: "vegetable", price: 80, unit: "kg", icon: "🫑", rating: 4.4, reviews: 64, organic: false, deal: 10, stock: 45, desc: "Crisp, sweet peppers in vibrant colors — great in stir-fries.", tags: ["capsicum", "pepper"] },
  { id: "v07", name: "Cauliflower", category: "vegetable", subcat: "vegetable", price: 40, unit: "piece", icon: "🥦", rating: 4.1, reviews: 58, organic: false, deal: 0, stock: 40, desc: "Mild and versatile — perfect for curries or roasting whole.", tags: ["cauliflower"] },
  { id: "v08", name: "Cucumber", category: "vegetable", subcat: "vegetable", price: 30, unit: "kg", icon: "🥒", rating: 4.2, reviews: 90, organic: false, deal: 0, stock: 80, desc: "Cool and crunchy — ideal for salads and raita.", tags: ["cucumber"] },
  { id: "v09", name: "Brinjal (Eggplant)", category: "vegetable", subcat: "vegetable", price: 45, unit: "kg", icon: "🍆", rating: 4.0, reviews: 40, organic: false, deal: 0, stock: 50, desc: "Glossy purple brinjals, perfect for bharta and curries.", tags: ["brinjal", "eggplant"] },
  { id: "v10", name: "Green Peas", category: "vegetable", subcat: "vegetable", price: 70, unit: "kg", icon: "🫛", rating: 4.5, reviews: 66, organic: true, deal: 0, stock: 33, desc: "Sweet, tender peas, fresh-shelled for curries and pulao.", tags: ["peas"] },
  { id: "v11", name: "Green Chilli", category: "vegetable", subcat: "vegetable", price: 60, unit: "250g", icon: "🌶️", rating: 4.3, reviews: 52, organic: false, deal: 0, stock: 60, desc: "Sharp, fiery chillies to add heat to any dish.", tags: ["chilli", "spicy"] },
  { id: "v12", name: "Ginger", category: "vegetable", subcat: "vegetable", price: 120, unit: "kg", icon: "🫚", rating: 4.4, reviews: 44, organic: false, deal: 0, stock: 30, desc: "Pungent and aromatic — essential for teas and curries.", tags: ["ginger"] },
  { id: "v13", name: "Garlic", category: "vegetable", subcat: "vegetable", price: 180, unit: "kg", icon: "🧄", rating: 4.3, reviews: 38, organic: false, deal: 0, stock: 28, desc: "Strong, aromatic garlic bulbs for everyday cooking.", tags: ["garlic"] },
  { id: "v14", name: "Pumpkin", category: "vegetable", subcat: "vegetable", price: 35, unit: "kg", icon: "🎃", rating: 4.0, reviews: 20, organic: false, deal: 0, stock: 25, desc: "Sweet, dense pumpkin — great for soups and sabzi.", tags: ["pumpkin"] },
  { id: "v15", name: "Bottle Gourd (Lauki)", category: "vegetable", subcat: "vegetable", price: 30, unit: "piece", icon: "🥒", rating: 3.9, reviews: 25, organic: false, deal: 0, stock: 32, desc: "Light, mild gourd that's gentle on digestion.", tags: ["lauki", "gourd"] },
  { id: "v16", name: "Sweet Corn", category: "vegetable", subcat: "vegetable", price: 50, unit: "piece (2pc)", icon: "🌽", rating: 4.4, reviews: 70, organic: false, deal: 0, stock: 48, desc: "Juicy, golden corn — boil, grill, or roast.", tags: ["corn"] },
  { id: "v17", name: "Beetroot", category: "vegetable", subcat: "vegetable", price: 45, unit: "kg", icon: "🟣", rating: 4.1, reviews: 30, organic: true, deal: 0, stock: 35, desc: "Earthy, deep-red roots, rich in iron and folate.", tags: ["beetroot"] },
  { id: "v18", name: "Radish", category: "vegetable", subcat: "vegetable", price: 30, unit: "kg", icon: "🥬", rating: 3.8, reviews: 18, organic: false, deal: 0, stock: 40, desc: "Crisp and peppery — great in salads or parathas.", tags: ["radish"] },
  { id: "v19", name: "Mushroom (Button)", category: "vegetable", subcat: "vegetable", price: 70, unit: "200g pack", icon: "🍄", rating: 4.4, reviews: 56, organic: true, deal: 0, stock: 38, desc: "Fresh white button mushrooms, mild and meaty.", tags: ["mushroom"] },
  { id: "v20", name: "Sweet Potato", category: "vegetable", subcat: "vegetable", price: 55, unit: "kg", icon: "🍠", rating: 4.3, reviews: 27, organic: true, deal: 0, stock: 30, desc: "Naturally sweet and packed with fibre and beta-carotene.", tags: ["sweetpotato"] },

  // ---------------- LEAFY GREENS ----------------
  { id: "l01", name: "Spinach (Palak)", category: "vegetable", subcat: "leafy", price: 30, unit: "bunch", icon: "🥬", rating: 4.4, reviews: 80, organic: true, deal: 0, stock: 45, desc: "Tender, iron-rich spinach leaves — wash and use fresh.", tags: ["spinach", "leafy"] },
  { id: "l02", name: "Fenugreek (Methi)", category: "vegetable", subcat: "leafy", price: 25, unit: "bunch", icon: "🌿", rating: 4.2, reviews: 35, organic: false, deal: 0, stock: 40, desc: "Slightly bitter, fragrant leaves great in parathas and sabzi.", tags: ["methi", "leafy"] },
  { id: "l03", name: "Coriander (Dhania)", category: "vegetable", subcat: "leafy", price: 15, unit: "bunch", icon: "🌿", rating: 4.5, reviews: 95, organic: false, deal: 0, stock: 70, desc: "Fragrant garnish herb used in almost every Indian dish.", tags: ["coriander", "herb"] },
  { id: "l04", name: "Mint (Pudina)", category: "vegetable", subcat: "leafy", price: 15, unit: "bunch", icon: "🌿", rating: 4.5, reviews: 60, organic: false, deal: 0, stock: 55, desc: "Cool, refreshing mint for chutneys and drinks.", tags: ["mint", "herb"] },
  { id: "l05", name: "Lettuce (Iceberg)", category: "vegetable", subcat: "leafy", price: 60, unit: "piece", icon: "🥬", rating: 4.3, reviews: 42, organic: true, deal: 0, stock: 24, desc: "Crisp, watery leaves — the base of every good salad.", tags: ["lettuce", "salad"] },
  { id: "l06", name: "Cabbage", category: "vegetable", subcat: "leafy", price: 25, unit: "piece", icon: "🥬", rating: 4.0, reviews: 33, organic: false, deal: 0, stock: 50, desc: "Dense, crunchy cabbage — great for slaws and stir-fries.", tags: ["cabbage"] },
];

/* Coupon codes available in this demo store */
export const COUPONS = {
  "FRESH10":  { type: "percent", value: 10, label: "10% off your order" },
  "WELCOME50": { type: "flat", value: 50, label: "₹50 off your order" },
  "ORGANIC15": { type: "percent", value: 15, label: "15% off (organic lovers)" },
};

export const DELIVERY_FEE = 40;
export const FREE_DELIVERY_THRESHOLD = 500;
