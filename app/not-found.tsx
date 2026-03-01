import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Section from '@/components/Section';
import NotFoundClient from './NotFoundClient';

export default function NotFoundPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between">
      <Navbar />

      <Section className="px-5 sm:px-10">
        <h1 className="text-6xl font-bold">404! 😓</h1>
        <p className="text-2xl font-semibold pb-5 max-w-3xl">
          We couldn't find this page – that's too bad! Try using the links above to navigate elsewhere.
          You could also click this secret button below...
        </p>

        <NotFoundClient />
      </Section>

      <Footer />
    </div>
  );
}
