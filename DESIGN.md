# Why Stride focuses on fit

Imagine leaving for a gig in Bandra in an hour. Finding red shoes is easy. The harder questions are whether your size is available, when the pair will arrive and what you will actually pay. Those questions shaped this five-screen prototype.

## Public product comparison

These are observations from publicly visible pages and marketing material, with design hypotheses to test. No access to internal analytics, real deliveries or customer satisfaction data was assumed.

| Product | Strength | Risk to test | Stride decision |
| --- | --- | --- | --- |
| [Quickeee](https://quickeee.com/) and its [app listing](https://play.google.com/store/apps/details?id=com.quickeee.app) | Combines fast local fashion with trying items at home. The website includes brand navigation, prices and shopping controls. | A visitor may see the first-order offer before understanding local eligibility or the cost of a partial return. | Keep the city in the header and repeat the estimate at checkout. Make sizes editable without removing the pair. |
| [Myntra M-Now](https://www.youtube.com/watch?v=ci5G8FPBVko) | Advertises broad choice and delivery starting at 30 minutes. | A large assortment can slow a time-sensitive decision. A starting time may be mistaken for a guarantee. | Limit the first release to 12 pairs, with category filters, search and quick size selection. |
| [Slikk](https://www.slikk.club/) | Puts Try & Buy and refunds near its delivery promise. | Refund timing and eligibility become particularly important after payment. | Demonstrate a recoverable failure with an explicit charge status and a printable order record. |

## Visual decisions

The blue running track and lime call to action give the catalogue the feel of a sports campaign. In the bag and at payment, the photograph gives way to a white background and aligned amounts. A shopper can inspect the same price calculation throughout. The best deal is ranked by rupees saved, so a headline percentage never overrides a better flat discount.

## What Quickeee could test next

1. **Set realistic expectations.** Calculate a postcode and size-specific delivery window before adding an item. Measure the share delivered within that window and the rate of cancellations after checkout. Monitor late deliveries by neighbourhood before advertising a tighter promise.
2. **Explain try-at-home before payment.** Show the allowed trial time, exclusions, and what happens to the coupon and refund if only one of two pairs is kept. Test whether shoppers can predict their final cost. Track refund enquiries per 100 orders and actual refund time.
3. **Make failures recoverable.** Distinguish a confirmed decline from a pending bank response. Preserve the bag, show the order reference and prevent duplicate charges using server-side idempotency. Measure successful retries alongside duplicate-payment reports.
4. **Check accessibility with people.** Run keyboard and screen-reader sessions at 360px and desktop widths. Measure completion and errors rather than treating a visual inspection as an accessibility audit.

The prototype demonstrates the front end only. Live stock, dispatch promises, server-verified prices, trial returns and payment reconciliation require operational data. These are proposed experiments, not measured improvements to Quickeee’s reputation.
