# N-Commerse

An e-commerce demo: a storefront with a cart, a checkout in Stripe's test mode, and an admin dashboard.

## What it does

- Sign-up and sign-in through Firebase Authentication.
- Product listing and a cart managed with Redux Toolkit.
- Checkout wired to Stripe in test mode; no real payments are taken.
- An admin dashboard with a sales overview chart.
- Responsive layout built with Tailwind CSS.

## Stack

React, Vite, Redux Toolkit, Firebase, Stripe (test mode), Tailwind CSS.

## Run it locally

```bash
npm install
cp .env.example .env    # add your own Firebase and Stripe test keys
npm run dev
```

Firebase and Stripe keys are read from environment variables. Nothing is committed, and the app will not start without your own keys.

## Notes

This is a demonstration build. The checkout runs against Stripe's sandbox, so no card is charged and no order is fulfilled.
