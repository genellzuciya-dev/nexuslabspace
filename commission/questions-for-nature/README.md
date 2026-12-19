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

## Stripe Payment Link setup (test mode first)
1. In Stripe, switch to test mode. Create a product "Questions for Nature: personalized collection
   (6 cards)" with a one-time price.
2. Create a Payment Link for it. Limit quantity to 1.
3. After payment: "Don't show confirmation page", redirect to
   `https://www.nexuslabspace.com/commission/questions-for-nature/thank-you/`.
4. Turn on customer email receipts (Settings > Customer emails > Successful payments).
5. Put the test link in `paymentLink`, run a test order with card 4242 4242 4242 4242, and check that the
   Formspree email and the Stripe payment show the same reference.
6. Repeat in live mode and swap in the live link.

## Not automated (by design for now)
There's no server on GitHub Pages, so there's no webhook. Payment is verified by checking Stripe, not
by the page. If you later want automatic "paid" emails, that needs a small serverless function with a
verified Stripe webhook.
