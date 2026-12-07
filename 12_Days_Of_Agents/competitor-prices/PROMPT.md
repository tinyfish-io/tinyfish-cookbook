# Competitor Prices: the prompt

Paste this into Claude, ChatGPT or any agent that has TinyFish connected. Change the parts in
brackets.

## If you sell a product

```text
Use TinyFish TinySet to build a dataset of 50 sellers of [8 oz soy candles] to shoppers
in [the US]: big retailers, brands' own stores, and small independent makers, not just the names
everyone knows. One row per seller, with their standard [8 oz soy candle], the kind of seller,
today's price, size, price per [oz], whether it's in stock, any deals or free shipping, and a link
to the product page. Only keep sellers that really sell [8 oz soy candles, not wax melts, diffusers
or gift sets].

When it's done, tell me the price range and the middle price, how many sellers I'm cheaper than at
[$24], the middle price for big retailers vs brands vs independent makers, how prices spread across
price bands, and who is discounting right now. Show me the 20 sellers closest to my price and give
me the link to the full table.
```

## If you sell software or a service

```text
Use TinyFish TinySet to build a dataset of the paid plans from at least 50 companies that compete
with [my product: an online booking tool for hair salons], including small and new ones, not just
the market leaders. One row per company and plan, with the monthly price, the yearly price per
month, what you get (seats, usage or credits), any usage pricing, the free plan or trial, and a
link to the pricing page.

When it's done, show me where my [Pro plan at $39/month for up to 5 stylists] sits, the middle
price for a plan like mine, which competitors charge by usage and how much, and give me the link to
the full table.
```
