# Stride — Sneaker Club

A five-screen, responsive Mumbai sneaker shop. This independent internship prototype uses fictional products, addresses, payments and delivery estimates.

## Run

Use Python 3 to serve the static directory from the repository root.

    python -m http.server 8080 --directory dist

Open http://localhost:8080 in a modern browser. Use HTTP because the browser loads native JavaScript modules. No npm installation, secrets, gateway or backend are required. Any static host can publish dist directly.

Run the pricing and validation checks with Node.js 18 or later.

    node test.mjs

## Review path

1. Filter the catalogue or open Shop the drop. Pick UK 8 and add Rosso Sprint.
2. Reload the bag, change the size, and try two pairs. Identical product and size combinations merge.
3. Return to one pair and apply STRIDE15. The ₹1,799 subtotal becomes ₹1,529 after a ₹270 coupon discount.
4. Change address and try fail@upi. The declined attempt preserves the order. Retry with PhonePe, or use demo@upi.
5. Check the receipt, print it or save as PDF, and continue shopping.

Card buttons populate one of three allowlisted test numbers. Use a future expiry, 123 and Demo Shopper. Never enter real payment or address information. Bank picks and the full demo list are simulated. Cash is available below ₹5,000 payable.

## Architecture

Native HTML, CSS and JavaScript keep the path from an event to a displayed amount short enough to trace in a review. No build or network services are needed. dist/store.mjs holds products, offer rules, merging and pure quotes. dist/app.mjs renders each screen and handles events. dist/style.css contains the visual system and breakpoints. Hash navigation supports Back. Local storage holds bag lines, the selected code, wishlist and last demo receipt. Address edits live in memory. Payment fields are excluded from storage.

## Rules and boundaries

- Free shipping starts at ₹1,000 of selling price before coupons. ₹999 costs ₹49 to ship. An empty bag has no fee.
- Coupon minima use the same subtotal. Percentage savings round to the nearest rupee before the cap. Expiry is inclusive through the end of the displayed day in India. Coupons never stack.
- The bag clears when a successful receipt is created so Back cannot resubmit it. Continue shopping opens a fresh listing. COD is labelled due on delivery.
- All UK sizes are assumed in stock. Delivery uses a fixed one-hour estimate. The demo does not process returns, verify serviceability or reconcile real payments. Coupons have fixed mock expiries in 2028.

## Credits

AI-assisted design and implementation. Product and campaign artwork was generated for this prototype and compressed locally. Names and offers are fictional. Inter and Barlow Condensed are bundled as subsets with their SIL Open Font License files. See DESIGN.md for the product rationale.
