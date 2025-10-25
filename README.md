This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Create a `.env.local` in the root of the project directory and add this in

```
NEXT_PUBLIC_BASE_URL=<base-url>
```

Run the development server:

**For the signboards in AH, make sure that you're on the main branch**

For the signboard in Zone B

```bash
npm run dev:signboard0
```

For the signboard in Zone A

```bash
npm run dev:signboard1
```

**For the signboards in NUS, switch to the `cde-signboard` branch**

```
git checkout cde-signboard
```

For the signboard outside Department of Biomedical Engineering

```
npm run dev:signboard0
```

For the signboard outside LT6

```
npm run dev:signboard1
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Healthcare Icons

https://healthicons.org/
