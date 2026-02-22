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
