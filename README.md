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
