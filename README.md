# Stride Sneaker Club

[**Open the live store**](https://stride-sneaker-club--magical-kashata-b5db0b.netlify.app/) · [Watch the 72-second walkthrough](docs/Stride-Walkthrough.mp4) · [Read the design notes](DESIGN.md)

Stride is a responsive sneaker shop built for the Quickeee engineering assignment. Shoppers can choose a size, compare offers by actual savings and retry a failed payment without rebuilding their bag. The Mumbai delivery estimate, inventory and payments are simulated.

![Stride catalogue with the Fast Lane collection and category filters](docs/screenshots/desktop-1.jpg)

## Try the full flow

1. Open **Shop the drop**, select UK 8 and add Rosso Sprint to the bag.
2. Change the quantity or size and refresh. The bag retains your edits. Set the quantity back to one.
3. Open **View coupons** and apply `STRIDE15`. The ₹1,799 subtotal drops by ₹270 to **₹1,529**, with free delivery.
4. At checkout, switch the saved address. Enter `fail@upi` to simulate a decline, then retry with PhonePe or `demo@upi`.
5. Review the order ID, amount and estimated arrival. Print the receipt or choose **Continue shopping** to return to an empty bag.

Use fictional details only. The payment buttons simulate transactions locally.

| Payment option | How to test |
| --- | --- |
| UPI | Select Google Pay, PhonePe or Paytm, or enter a valid demo ID. |
| Card | Select Visa, Mastercard or RuPay to fill a test number. Use a future MM/YY, CVV `123` and name `Demo Shopper`. |
| Net banking | Select a popular bank or choose from the demo bank list. |
| Cash on delivery | Available when the final amount is below ₹5,000. The receipt shows the amount due. |

## Run locally

Install Git and Python 3.8 or newer. The store uses native JavaScript modules, so serve the files over HTTP.

```sh
git clone https://github.com/shivam-shukla888/stride-sneaker-club.git
cd stride-sneaker-club
python -m http.server 8080 --directory dist
```

Open [localhost:8080](http://localhost:8080/). If your system uses `python3` or `py`, substitute that command for `python`. No package installation, API keys or build step are required.

### Run the tests

With Node.js 18+ installed, run this from the repository root.

```sh
node test.mjs
```

Expected output is `16 assertions passed`. Tests cover delivery thresholds, coupon eligibility, expiry, rounding, capped discounts, size merging, currency formatting, UPI validation and card network detection.

## How it works

The app uses HTML, CSS and plain JavaScript. With five screens and local data, a single pricing function keeps every screen consistent and makes the calculations easy to test.

| File | Responsibility |
| --- | --- |
| [dist/store.mjs](dist/store.mjs) | 12 products, six coupons, bag merging, pricing and payment validation helpers |
| [dist/app.mjs](dist/app.mjs) | Screen rendering, hash navigation, interactions and checkout state |
| [dist/style.css](dist/style.css) | Responsive layout, focus styles, reduced motion and print styles |
| [test.mjs](test.mjs) | Standalone checks using Node’s built-in assertions |

- **Delivery** costs ₹49 for a non-empty bag up to ₹999. It is free from ₹1,000, based on the selling price before coupons.
- **Coupons** use the same subtotal. One code applies at a time. Percentage savings round to whole rupees and respect the cap. The demo offers expire in 2028.
- **Persistence** uses local storage for bag items, the selected code, wishlist and last demo receipt. Address changes and payment form fields stay in memory.
- **Hosting** uses a separate Netlify preview. To host a copy, publish the `dist/` directory as a static site.

## Screenshots

| Screen | Desktop · 1440px | Mobile · 360px |
| --- | --- | --- |
| Catalogue | [Desktop](docs/screenshots/desktop-1.jpg) | [Mobile](docs/screenshots/mobile-1.jpg) |
| Bag | [Desktop](docs/screenshots/desktop-2.jpg) | [Mobile](docs/screenshots/mobile-2.jpg) |
| Coupons | [Desktop](docs/screenshots/desktop-3.jpg) | [Mobile](docs/screenshots/mobile-3.jpg) |
| Checkout | [Desktop](docs/screenshots/desktop-4.jpg) | [Mobile](docs/screenshots/mobile-4.jpg) |
| Confirmation | [Desktop](docs/screenshots/desktop-5.jpg) | [Mobile](docs/screenshots/mobile-5.jpg) |

## Scope and credits

All sizes are assumed available. Delivery uses a fixed one-hour estimate. A production version would need server-side inventory, serviceability, pricing and payment reconciliation. [DESIGN.md](DESIGN.md) explains the trade-offs and suggested usability tests.

Design and implementation were AI-assisted. The product and campaign artwork was generated for this prototype. Inter and Barlow Condensed are included under their respective [Inter](dist/inter-license.txt) and [Barlow Condensed](dist/barlow-condensed-license.txt) font licences.
