# Questions for Nature: order page (unlisted)

`/commission/questions-for-nature/` takes the customer's question, then sends them to Stripe to pay.
`/commission/questions-for-nature/thank-you/` is where Stripe returns them after paying.
Both pages are `noindex, nofollow`, not in the sitemap and not linked from the site.

## How an order works
1. The customer fills in the form. The page makes an order reference (like `QFN-7K2P-XM4D`).
2. The question goes to you by email through the site's existing Formspree form, with the subject
   "Questions for Nature order QFN-… (awaiting payment)".
3. The customer goes to the Stripe Payment Link. Only the order reference (`client_reference_id`) and
   their email go to Stripe. The question never does.
4. After paying, Stripe sends them to the thank-you page and emails them a receipt. Stripe emails you
   about the payment.
5. You match the payment to the question by the reference: in Stripe, open the payment and look for
   the client reference ID. Only start work when Stripe shows the payment as succeeded.

If someone leaves Stripe without paying and comes back, the page offers to continue to payment with
the same reference, so the question isn't sent twice.

## Settings
At the bottom of `index.html`, in `window.QFN_ORDER`:
- `price`, `regularPrice`, `priceNote`: what the page shows. Must match the Payment Link's price.
- `paymentLink`: the Stripe Payment Link URL. While it's empty the page is in preview and sends nothing.
- `formEndpoint`: the existing Formspree form.

## Stripe setup (live since Dec 19, 2026)
- Product: "Questions for Nature: Personalized Collection (6 cards)", one-off $97.00 USD, with the
  six-card holiday image.
- Payment Link: `https://buy.stripe.com/dRm9AU1bTbYFdQx82TafS00` (live). Quantity fixed at 1.
  After payment it redirects to `https://www.nexuslabspace.com/commission/questions-for-nature/thank-you/`.
  In the Stripe dashboard, Payment Links are under Payments > Checkout.
- Receipts: Settings > Customer emails > Successful payments should be on.
- Promotion codes: allowed on the link. The owner test coupon (100% off, one use) is for $0 test orders.
  Check that no other 100%-off promotion code is active, since any active code works on this link.
- No invoice PDF (Stripe charges 0.4% for those); the receipt is the confirmation.

## Testing an order
1. Open the order page, fill in the form and continue to Stripe.
2. Use the owner test code (or pay and refund in Stripe).
3. Check: you land on the thank-you page, a Formspree email arrives with a QFN- reference, and the
   Stripe payment shows the same reference as its client reference ID.

## Changing the price
Edit the price in Stripe (new price on the product, then update the Payment Link) and change `price`,
`regularPrice` and `priceNote` in `window.QFN_ORDER` to match. "Holiday special" refers to the $97
price; if the price goes back to $195, set `price` to "$195" and replace the Stripe product image,
which says "Holiday Special • $97".

## Not automated (by design for now)
There's no server on GitHub Pages, so there's no webhook. Payment is verified by checking Stripe, not
by the page. If you later want automatic "paid" emails, that needs a small serverless function with a
verified Stripe webhook.
