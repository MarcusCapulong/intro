import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.
        </p>
        <i>
          I'm definitely more passionate about the logic and infrastructure aspect. There’s something totally satisfying about what you could call “problem-solving” – how you’re going to structure this data to make it scalable or how you’re going to lock down this authentication flow to make it foolproof. Yes, what you see, which is essentially the front end, gets all this attention, but from where I stand, I think you could even see the back end as the underpinning that enables all this to take place. It’s absolutely wonderful to create this pretty interface, but what gets me is this "magic" of things working in the background.
        </i>

        <p>
          Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?
        </p>

        <i>
          I’m really looking forward to diving deeper into Node.js. Since I tend to lean towards the backend, the idea of using JavaScript to build scalable server-side applications and APIs is super appealing to me. On the flip side, I’m also eager to get comfortable with Tailwind CSS. Even though it's a UI tool, its utility-first approach feels really logical and efficient, allowing me to handle styling quickly without getting bogged down in complex custom CSS files.
        </i>

        <p>
          What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?
        </p>

        <i>
          I’ve always been fascinated by real-time collaboration features, like seeing someone else’s cursor move or text update live in a shared document. It feels so seamless on the screen, but I know the logic required to sync that state across multiple users without conflicts must be incredibly complex. I’d love to use Node.js to handle those WebSocket connections and the backend event loop, while using Tailwind CSS to make the UI updates look smooth and instantaneous.
        </i>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}