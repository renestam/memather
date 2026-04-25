# MeMather

MeMather is a social platform for improving your mental math skills and sharing problems and knowledge. It includes 1v1 battles with two different modes, detailed lessons, customizable exercises, and a leaderboard with fun stats.

[LÄS HELA DOKUMENTET!]

The app is built with Next.js using Convex, PostgreSQL with Drizzle ORM, Clerk, Tailwind CSS, MDX, Framer Motion, Zod, and more. It is deployed to Vercel and hosted on the [memather.com](https://memather.com) domain. The database is hosted by Neon. The authentication flow uses Clerk's automatically configured Google sign-in in the development environment, and, for now, sends an email link in production.

## Getting Started

Here, npm is used, but the same goes for yarn, pnpm or bun.

First, install the dependencies:

```bash
npm install
```

Then, start the development environment:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The initial page shown can be found at `app/page.tsx`. 

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## A Message To Andreas
It's not as daunting as it looks – a message to Andreas!

The `app` directory contains all the app routes, like pages, images and the very small API. This is mostly design, display logic and data fetching utilizing functionality defined elsewhere.

The `components` directory almost exclusively contains display logic and design. These are the components used all throughout the app's interface. It might not be the most interesting, except maybe the `Exercise.tsx` file.

In `utils`, you'll find functions with reusable, extracted logic. It might not be the most interesting either but `generateProblems.ts`, for example, contains some nice code.

The `services` directory contains the API's communication with the database. These are functions that are called from `app/api`. The `lib` directory is similar but contains reusable logic, like `utils` but for external functionality and logic specific to this particular project.

`lessons` contains the markdown files for the lesson content. The `drizzle` directory is just a record of all the changes made to the database through the Drizzle ORM. `db` contains the schema for the database tables, as well as the logic used for connecting to the database client.

The `convex` directory is where all the code for the battles' backend logic. It's divided into a `queue` and `battle` folder, each with files named after the type of function it contains. Because of this, the entire flow might be a bit hard to follow, requiring jumping between files. Though, the logic is split up into managable functions making the overall structure quite reasonable.

That's it. Take care!

// Renestam
