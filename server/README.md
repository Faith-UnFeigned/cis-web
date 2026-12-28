# Support service

Opens Stripe's payment page for the website's Support page, monthly or one time.
The website is a static site, so it can't keep Stripe's secret key. This service
does, and nothing else: it stores no data and never sees card details.

It checks every request itself: only US dollars, $1 to $10,000, monthly or once,
and only from the website's own address.

## Set up

### 1. Stripe

Do this in a sandbox first, then again in live mode.

1. Under [API keys](https://dashboard.stripe.com/apikeys), create a restricted key
   with one permission: **Checkout Sessions: Write**.
2. Under [Customer emails](https://dashboard.stripe.com/settings/emails), turn on
   emails for successful payments. The thank-you page promises a receipt.
3. Under [Customer portal](https://dashboard.stripe.com/settings/billing/portal),
   allow canceling and updating payment methods. The link is in `src/data/links.ts`.

### 2. Render

1. Choose **New > Blueprint** and this repository. Render reads `render.yaml`,
   asks for `STRIPE_SECRET_KEY`, and creates `cis-web-support`.
2. On the website's static site, add the variable `VITE_SUPPORT_SERVICE_URL` with
   the address of the new service, and choose **Save, rebuild, and deploy**. The
   variable is read when the site is built, so saving alone changes nothing. The
   Support page now uses Stripe. Remove the variable and rebuild to go back to PayPal.

| Variable | Where | Value |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | This service | The restricted key, `rk_test_…` or `rk_live_…`. Never put it in the repository or on the static site |
| `SITE_ORIGINS` | This service, optional | Addresses that may start a payment, separated by commas. Default: `https://www.christinsong.app,https://christinsong.app` |
| `STRIPE_MONTHLY_PRODUCT`, `STRIPE_ONE_TIME_PRODUCT` | This service, optional | Product IDs, `prod_…`. See [Name and image](#name-and-image) |
| `VITE_SUPPORT_SERVICE_URL` | The static site | For example `https://cis-web-support.onrender.com` |

On Render's free plan, the service sleeps after 15 minutes without visitors and
takes about a minute to wake. The Support page wakes it on opening. A paid plan
never sleeps.

## Name and image

Without the product variables, Stripe shows the app icon and the names in
`src/support.ts`. To manage them in Stripe instead:

1. In the [product catalog](https://dashboard.stripe.com/products), add one product
   for monthly support and one for one-time support, each with a name and an image.
   Stripe asks for a price, but it isn't used: supporters pick their own amount.
2. Copy each product's ID into the matching variable on this service, and deploy.

Later changes to the name or image need only Stripe. Test and live products have
different IDs, which must match the key. Don't archive a product that is in use here.

## If something doesn't work

| What you see | Cause |
| --- | --- |
| The Support page still offers only PayPal | The site was built without `VITE_SUPPORT_SERVICE_URL`. Rebuild it. A sleeping or failing service never causes this |
| "The payment page couldn't be opened" | See the service's logs. "Refused a request" means the site's address isn't in `SITE_ORIGINS`. Anything else is Stripe's own message, often about the key |

## Test a payment

With a test key, pay with card `4242 4242 4242 4242`, any future date and any CVC.
The live customer portal doesn't know supporters made with a test key.

## Run locally

Needs Node 22.18 or newer.

```bash
cd server
npm install
STRIPE_SECRET_KEY=rk_test_… SITE_ORIGINS=http://localhost:5173 npm start
```

In another terminal, from the root of the repository:

```bash
VITE_SUPPORT_SERVICE_URL=http://localhost:10000 npm run dev
```

`npm test` and `npm run typecheck` need no key.
