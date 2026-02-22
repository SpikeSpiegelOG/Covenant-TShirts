# Iron Covenant Apparel - Full Code Export

Copy everything in this file and paste it into another AI.

## FILE: index.html

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Iron Covenant Apparel</title>
  <meta name="description" content="Military discipline, Christian conviction, grind mindset. Shop mission-ready t-shirts with secure Shopify checkout.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#shop">Skip to shirts</a>

  <header class="site-header">
    <div class="brand">
      <p class="eyebrow">FAITH + DISCIPLINE + EXECUTION</p>
      <h1>Iron Covenant Apparel</h1>
      <p class="headline-copy">Simple shopping. Mission-driven shirts. Secure checkout.</p>
    </div>

    <nav class="site-nav" aria-label="Main navigation">
      <a href="#shop">Shop Shirts</a>
      <a href="#size-guide">Size Guide</a>
      <a href="#checkout">How To Order</a>
    </nav>
  </header>

  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-content">
        <h2 id="hero-title">Built for men and women who work hard, stand on faith, and stay ready.</h2>
        <p>Choose your shirt, confirm your fit, and complete checkout on Shopify in minutes.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#shop">View Shirts</a>
          <a class="btn btn-secondary" href="#size-guide">Find My Size</a>
        </div>
      </div>
      <div class="hero-badges" aria-label="Shopping steps">
        <article>
          <h3>1. Pick Shirt</h3>
          <p>Browse all styles in one place.</p>
        </article>
        <article>
          <h3>2. Confirm Fit</h3>
          <p>Use the size chart and quick size finder.</p>
        </article>
        <article>
          <h3>3. Checkout</h3>
          <p>Pay securely with Shopify checkout.</p>
        </article>
      </div>
    </section>

    <section id="shop" class="panel" aria-labelledby="shop-title">
      <div class="panel-heading">
        <h2 id="shop-title">Mission-Ready T-Shirts</h2>
        <p>Click a shirt, choose your size, and add to cart.</p>
      </div>

      <div id="shopify-status" class="notice" aria-live="polite"></div>
      <div id="shopify-collection"></div>
    </section>

    <section id="size-guide" class="panel" aria-labelledby="size-title">
      <div class="panel-heading">
        <h2 id="size-title">Size Difference Explained</h2>
        <p>Use this guide to avoid guesswork before checkout.</p>
      </div>

      <div class="fit-cards">
        <article>
          <h3>Standard Fit</h3>
          <p>Balanced fit through chest and shoulders. Most customers choose this.</p>
        </article>
        <article>
          <h3>Athletic Fit</h3>
          <p>More tapered around the waist. Feels closer to the body.</p>
        </article>
        <article>
          <h3>Relaxed Fit</h3>
          <p>Extra room in chest and torso. Good for a looser feel.</p>
        </article>
      </div>

      <div class="table-wrap" role="region" aria-label="Shirt size chart">
        <table>
          <thead>
            <tr>
              <th>Size</th>
              <th>Chest (in)</th>
              <th>Body Length (in)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>S</td>
              <td>34 - 37</td>
              <td>28</td>
            </tr>
            <tr>
              <td>M</td>
              <td>38 - 41</td>
              <td>29</td>
            </tr>
            <tr>
              <td>L</td>
              <td>42 - 45</td>
              <td>30</td>
            </tr>
            <tr>
              <td>XL</td>
              <td>46 - 49</td>
              <td>31</td>
            </tr>
            <tr>
              <td>2XL</td>
              <td>50 - 53</td>
              <td>32</td>
            </tr>
            <tr>
              <td>3XL</td>
              <td>54 - 57</td>
              <td>33</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="size-tool">
        <h3>Quick Size Finder</h3>
        <p>Enter chest measurement and fit preference for a fast recommendation.</p>

        <form id="size-form" novalidate>
          <label for="chest-size">Chest measurement (inches)</label>
          <input id="chest-size" name="chest-size" type="number" min="30" max="65" step="0.5" required>

          <label for="fit-preference">Fit preference</label>
          <select id="fit-preference" name="fit-preference">
            <option value="standard">Standard</option>
            <option value="snug">Athletic (snugger)</option>
            <option value="relaxed">Relaxed (looser)</option>
          </select>

          <button type="submit" class="btn btn-primary">Show Recommended Size</button>
        </form>

        <p id="size-result" class="size-result" aria-live="polite"></p>
      </div>
    </section>

    <section id="checkout" class="panel" aria-labelledby="checkout-title">
      <div class="panel-heading">
        <h2 id="checkout-title">Checkout Is Simple</h2>
      </div>

      <ol class="checkout-steps">
        <li>Pick your shirt and size in the shop section.</li>
        <li>Click <strong>Add to Cart</strong>.</li>
        <li>Open the cart and press <strong>Checkout Securely</strong>.</li>
        <li>Fill shipping and payment details on Shopify and place order.</li>
      </ol>

      <p class="checkout-note">Shopify handles payment processing and order confirmation automatically.</p>
    </section>
  </main>

  <footer class="site-footer">
    <p>Iron Covenant Apparel</p>
    <p>Discipline in work. Strength in faith.</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>

```

## FILE: styles.css

```css
:root {
  --bg: #161c15;
  --bg-elevated: #212920;
  --panel: #273026;
  --ink: #f5f1e4;
  --ink-soft: #d6d0bc;
  --accent: #c2a14d;
  --accent-deep: #9b7b2d;
  --line: #5f6b4b;
  --cta: #8c3020;
  --cta-hover: #742619;
  --max-width: 1100px;
  --radius: 14px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  color: var(--ink);
  background:
    radial-gradient(circle at 15% -10%, #3a452e 0%, transparent 45%),
    radial-gradient(circle at 80% 0%, #2c3424 0%, transparent 42%),
    repeating-linear-gradient(
      -45deg,
      rgba(223, 209, 166, 0.045) 0,
      rgba(223, 209, 166, 0.045) 8px,
      transparent 8px,
      transparent 16px
    ),
    var(--bg);
  font-family: "Merriweather", serif;
  line-height: 1.55;
  min-height: 100vh;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  background: #000;
  color: #fff;
  padding: 0.5rem 0.8rem;
  z-index: 10;
}

.skip-link:focus {
  left: 0.5rem;
}

.site-header,
main,
.site-footer {
  width: min(100% - 2rem, var(--max-width));
  margin-inline: auto;
}

.site-header {
  display: flex;
  gap: 1.2rem;
  justify-content: space-between;
  align-items: center;
  padding: 1.3rem 0;
  border-bottom: 1px solid var(--line);
}

.eyebrow {
  margin: 0;
  font-family: "Barlow Condensed", sans-serif;
  letter-spacing: 0.09em;
  color: var(--accent);
  font-size: 0.95rem;
}

h1,
h2,
h3 {
  font-family: "Barlow Condensed", sans-serif;
  letter-spacing: 0.02em;
  margin-top: 0;
}

h1 {
  margin-bottom: 0.2rem;
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  line-height: 1;
}

.headline-copy {
  margin: 0;
  color: var(--ink-soft);
  font-size: 1.03rem;
}

.site-nav {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.site-nav a {
  color: var(--ink);
  text-decoration: none;
  font-family: "Barlow Condensed", sans-serif;
  font-size: 1.2rem;
  padding: 0.25rem 0.35rem;
  border-bottom: 2px solid transparent;
}

.site-nav a:hover,
.site-nav a:focus-visible {
  border-color: var(--accent);
}

main {
  padding: 1.4rem 0 2.2rem;
}

.hero {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1.2fr 1fr;
  align-items: stretch;
  margin-bottom: 1rem;
}

.hero-content,
.hero-badges {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: linear-gradient(180deg, rgba(39, 48, 38, 0.94), rgba(26, 33, 24, 0.97));
  padding: 1.3rem;
}

.hero-content h2 {
  font-size: clamp(1.55rem, 2.6vw, 2.15rem);
  line-height: 1.15;
  margin-bottom: 0.8rem;
}

.hero-content p {
  margin: 0 0 1rem;
  color: var(--ink-soft);
}

.hero-actions {
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  text-decoration: none;
  border: 0;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-family: "Barlow Condensed", sans-serif;
  font-size: 1.16rem;
  cursor: pointer;
}

.btn-primary {
  background: var(--cta);
  color: #fff;
}

.btn-primary:hover,
.btn-primary:focus-visible {
  background: var(--cta-hover);
}

.btn-secondary {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--line);
}

.btn-secondary:hover,
.btn-secondary:focus-visible {
  border-color: var(--accent);
  color: var(--accent);
}

.hero-badges {
  display: grid;
  gap: 0.75rem;
}

.hero-badges article {
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.75rem;
  background: rgba(14, 19, 13, 0.28);
}

.hero-badges h3 {
  margin-bottom: 0.2rem;
  font-size: 1.22rem;
  color: var(--accent);
}

.hero-badges p {
  margin: 0;
  color: var(--ink-soft);
  font-size: 0.98rem;
}

.panel {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: linear-gradient(180deg, rgba(39, 48, 38, 0.96), rgba(29, 35, 28, 0.99));
  padding: 1.2rem;
  margin-top: 1rem;
}

.panel-heading h2 {
  margin-bottom: 0.2rem;
  font-size: clamp(1.5rem, 2.2vw, 2rem);
}

.panel-heading p {
  margin-top: 0;
  margin-bottom: 1rem;
  color: var(--ink-soft);
}

.notice {
  display: none;
  border-radius: 10px;
  padding: 0.8rem;
  margin-bottom: 1rem;
  font-size: 0.96rem;
}

.notice.visible {
  display: block;
}

.notice.warning {
  border: 1px solid #9f8a58;
  background: rgba(159, 138, 88, 0.15);
}

.notice.success {
  border: 1px solid #6f8d48;
  background: rgba(111, 141, 72, 0.18);
}

.notice.error {
  border: 1px solid #ad4b3b;
  background: rgba(173, 75, 59, 0.2);
}

.notice strong {
  color: var(--accent);
}

.notice ul {
  margin: 0.35rem 0 0;
  padding-left: 1.1rem;
}

#shopify-collection {
  min-height: 190px;
}

.fit-cards {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 1rem;
}

.fit-cards article {
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.85rem;
  background: rgba(18, 22, 17, 0.32);
}

.fit-cards h3 {
  color: var(--accent);
  margin-bottom: 0.35rem;
  font-size: 1.27rem;
}

.fit-cards p {
  margin: 0;
  color: var(--ink-soft);
  font-size: 0.96rem;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 10px;
  margin-bottom: 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 480px;
}

th,
td {
  text-align: left;
  border-bottom: 1px solid #4f5b40;
  padding: 0.7rem;
}

th {
  background: rgba(21, 27, 19, 0.88);
  color: var(--accent);
  font-family: "Barlow Condensed", sans-serif;
  font-size: 1.08rem;
}

.size-tool {
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(20, 26, 18, 0.35);
  padding: 1rem;
}

.size-tool h3 {
  margin-bottom: 0.25rem;
}

.size-tool p {
  margin-top: 0;
  color: var(--ink-soft);
}

#size-form {
  display: grid;
  gap: 0.65rem;
  max-width: 440px;
}

label {
  font-family: "Barlow Condensed", sans-serif;
  font-size: 1.05rem;
}

input,
select {
  width: 100%;
  border: 1px solid #8b9872;
  border-radius: 8px;
  background: #f2eddf;
  color: #172113;
  padding: 0.65rem;
  font-size: 1rem;
}

.size-result {
  margin: 0.75rem 0 0;
  font-weight: 700;
  color: var(--accent);
}

.checkout-steps {
  margin: 0;
  padding-left: 1.25rem;
}

.checkout-steps li {
  margin-bottom: 0.55rem;
  color: var(--ink-soft);
}

.checkout-note {
  color: var(--ink);
  margin-bottom: 0;
}

.site-footer {
  border-top: 1px solid var(--line);
  color: var(--ink-soft);
  padding: 1.3rem 0 2rem;
  text-align: center;
}

.site-footer p {
  margin: 0.2rem 0;
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 900px) {
  .site-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero {
    grid-template-columns: 1fr;
  }

  .fit-cards {
    grid-template-columns: 1fr;
  }
}

```

## FILE: app.js

```javascript
const SHOPIFY_CONFIG = Object.freeze({
  domain: "YOUR_STORE.myshopify.com",
  storefrontAccessToken: "YOUR_STOREFRONT_ACCESS_TOKEN",
  collectionId: "YOUR_COLLECTION_ID"
});

const SIZE_BANDS = [
  { size: "S", min: 34, max: 37 },
  { size: "M", min: 38, max: 41 },
  { size: "L", min: 42, max: 45 },
  { size: "XL", min: 46, max: 49 },
  { size: "2XL", min: 50, max: 53 },
  { size: "3XL", min: 54, max: 57 }
];

function setShopStatus(type, html) {
  const statusEl = document.getElementById("shopify-status");

  if (!statusEl) {
    return;
  }

  statusEl.className = `notice visible ${type}`;
  statusEl.innerHTML = html;
}

function isPlaceholder(value) {
  return typeof value !== "string" || value.trim().startsWith("YOUR_");
}

function hasValidShopifyConfig() {
  return (
    !isPlaceholder(SHOPIFY_CONFIG.domain) &&
    !isPlaceholder(SHOPIFY_CONFIG.storefrontAccessToken) &&
    !isPlaceholder(SHOPIFY_CONFIG.collectionId)
  );
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;

    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed loading script: ${src}`));

    document.head.appendChild(script);
  });
}

async function initShopifyCollection() {
  const collectionNode = document.getElementById("shopify-collection");

  if (!collectionNode) {
    return;
  }

  if (!hasValidShopifyConfig()) {
    setShopStatus(
      "warning",
      `<strong>Shopify setup needed:</strong>
       Add your Shopify values in <code>app.js</code>.
       <ul>
         <li><code>domain</code></li>
         <li><code>storefrontAccessToken</code></li>
         <li><code>collectionId</code></li>
       </ul>`
    );
    return;
  }

  try {
    if (!window.ShopifyBuy) {
      await loadScript("https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js");
    }

    if (!window.ShopifyBuy || !window.ShopifyBuy.UI) {
      throw new Error("Shopify Buy Button SDK was not available.");
    }

    const client = window.ShopifyBuy.buildClient({
      domain: SHOPIFY_CONFIG.domain,
      storefrontAccessToken: SHOPIFY_CONFIG.storefrontAccessToken
    });

    const ui = await window.ShopifyBuy.UI.onReady(client);

    ui.createComponent("collection", {
      id: SHOPIFY_CONFIG.collectionId,
      node: collectionNode,
      moneyFormat: "%24%7B%7Bamount%7D%7D",
      options: {
        product: {
          buttonDestination: "cart",
          contents: {
            options: true
          },
          text: {
            button: "Add To Cart"
          },
          styles: {
            product: {
              "@media (min-width: 601px)": {
                "max-width": "calc(33.3333% - 24px)",
                "margin-left": "24px",
                "margin-bottom": "36px",
                width: "calc(33.3333% - 24px)"
              },
              "background-color": "#20271f",
              border: "1px solid #5f6b4b",
              "border-radius": "10px",
              padding: "14px"
            },
            title: {
              color: "#f5f1e4",
              "font-family": "Barlow Condensed, sans-serif",
              "font-size": "26px"
            },
            price: {
              color: "#e3d4aa",
              "font-family": "Barlow Condensed, sans-serif",
              "font-size": "22px"
            },
            button: {
              "font-family": "Barlow Condensed, sans-serif",
              "font-size": "20px",
              "background-color": "#8c3020",
              ":hover": {
                "background-color": "#742619"
              },
              ":focus": {
                "background-color": "#742619"
              },
              "border-radius": "8px",
              padding: "12px"
            }
          }
        },
        productSet: {
          styles: {
            products: {
              "@media (min-width: 601px)": {
                "margin-left": "-24px"
              }
            }
          }
        },
        modalProduct: {
          contents: {
            img: false,
            imgWithCarousel: true,
            button: false,
            buttonWithQuantity: true
          },
          text: {
            button: "Add To Cart"
          },
          styles: {
            product: {
              "background-color": "#20271f"
            },
            title: {
              color: "#f5f1e4",
              "font-family": "Barlow Condensed, sans-serif"
            },
            price: {
              color: "#e3d4aa"
            },
            button: {
              "font-family": "Barlow Condensed, sans-serif",
              "background-color": "#8c3020",
              ":hover": {
                "background-color": "#742619"
              },
              ":focus": {
                "background-color": "#742619"
              }
            }
          }
        },
        cart: {
          text: {
            title: "Your Cart",
            total: "Subtotal",
            button: "Checkout Securely"
          },
          styles: {
            cart: {
              "background-color": "#20271f"
            },
            title: {
              color: "#f5f1e4",
              "font-family": "Barlow Condensed, sans-serif"
            },
            close: {
              color: "#f5f1e4",
              ":hover": {
                color: "#f5f1e4"
              }
            },
            button: {
              "font-family": "Barlow Condensed, sans-serif",
              "font-size": "21px",
              "background-color": "#8c3020",
              ":hover": {
                "background-color": "#742619"
              },
              ":focus": {
                "background-color": "#742619"
              }
            }
          }
        },
        toggle: {
          styles: {
            toggle: {
              "font-family": "Barlow Condensed, sans-serif",
              "background-color": "#8c3020",
              ":hover": {
                "background-color": "#742619"
              },
              ":focus": {
                "background-color": "#742619"
              }
            },
            count: {
              "font-size": "18px"
            }
          }
        }
      }
    });

    setShopStatus("success", "Store connected. Add shirts to cart and use <strong>Checkout Securely</strong>.");
  } catch (error) {
    setShopStatus(
      "error",
      `Could not load Shopify products. Verify your values in <code>app.js</code>. <br><strong>Error:</strong> ${error.message}`
    );
  }
}

function findClosestBandIndex(chestSize) {
  const directMatch = SIZE_BANDS.findIndex((band) => chestSize >= band.min && chestSize <= band.max);

  if (directMatch >= 0) {
    return directMatch;
  }

  if (chestSize < SIZE_BANDS[0].min) {
    return 0;
  }

  return SIZE_BANDS.length - 1;
}

function getRecommendedSize(chestSize, fitPreference) {
  let index = findClosestBandIndex(chestSize);

  if (fitPreference === "snug" && index > 0) {
    index -= 1;
  }

  if (fitPreference === "relaxed" && index < SIZE_BANDS.length - 1) {
    index += 1;
  }

  return SIZE_BANDS[index];
}

function initSizeTool() {
  const form = document.getElementById("size-form");
  const result = document.getElementById("size-result");

  if (!form || !result) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const chestInput = document.getElementById("chest-size");
    const fitSelect = document.getElementById("fit-preference");

    if (!chestInput || !fitSelect) {
      return;
    }

    const chestSize = Number(chestInput.value);
    const fitPreference = fitSelect.value;

    if (Number.isNaN(chestSize) || chestSize < 30 || chestSize > 65) {
      result.textContent = "Please enter a chest size between 30 and 65 inches.";
      return;
    }

    const recommendation = getRecommendedSize(chestSize, fitPreference);

    result.textContent = `Recommended size: ${recommendation.size} (best for ${recommendation.min}-${recommendation.max} inch chest).`;
  });
}

function initApp() {
  initShopifyCollection();
  initSizeTool();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

```

## FILE: README.md

```markdown
# Iron Covenant Apparel - Shopify T-Shirt Site

Simple one-page storefront built for a straightforward customer flow:

1. Browse shirts
2. Check size guidance
3. Checkout securely with Shopify

## Files

- `index.html` - page layout and content
- `styles.css` - military + christian + grind visual theme
- `app.js` - Shopify products/cart/checkout integration + size helper

## Shopify Setup

1. In Shopify Admin, install and open the **Buy Button** sales channel.
2. Create a **Collection Buy Button** for the shirts you want to sell.
3. Open the generated Buy Button code and copy these values:
- `domain` (example: `yourstore.myshopify.com`)
- `storefrontAccessToken`
- `id` for the collection
4. Open `app.js` and replace:
- `YOUR_STORE.myshopify.com`
- `YOUR_STOREFRONT_ACCESS_TOKEN`
- `YOUR_COLLECTION_ID`

After that, products load on the page, customers add items to cart, and click **Checkout Securely** to complete payment through Shopify.

## Run Locally

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

```

