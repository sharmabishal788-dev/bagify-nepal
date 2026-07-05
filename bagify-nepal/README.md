# Bagify Nepal — Website

A premium e-commerce website for Bagify Nepal, built with Next.js, Tailwind CSS, and Framer Motion.

## What's inside

- `app/` — the main page and layout
- `components/` — Navbar, Hero, ProductGrid, ProductCard, ProductModal, WhyBagify, Footer, WhatsAppButton
- `data/products.js` — all 9 products with name, price, image, description (edit this file to change prices or add bags)
- `public/images/` — your uploaded product photos and logo

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) installed (version 18 or newer). Then, in this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser. Any change you save will show up instantly.

## 2. WhatsApp number

The WhatsApp button is already set to your number: `+977 970-855-3492`
(stored as `9779708553492` — country code + number, no `+` or spaces).

If this number ever changes, search for `9779708553492` across the project
and replace it everywhere. It appears in 4 files:

- `components/WhatsAppButton.js`
- `components/ProductModal.js`
- `components/Hero.js`
- `components/Footer.js`

## 3. Put it on GitHub

```bash
git init
git add .
git commit -m "Bagify Nepal website"
```

Then create a new repository on [GitHub](https://github.com) and follow the push instructions it gives you.

## 4. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → "New Project"
2. Import your GitHub repo
3. Click Deploy — Vercel detects Next.js automatically
4. Your site goes live at a `yourproject.vercel.app` URL

## 5. Editing products later

Open `data/products.js`. Each bag is one block like this:

```js
{
  id: "urban-nomad",
  name: "Urban Nomad",
  price: 2499,
  image: "/images/urban-nomad.png",
  ...
}
```

Change the `price`, `name`, or `description`, save, and the site updates automatically.
To add a new bag: drop its image into `public/images/`, then copy one block and edit it.
