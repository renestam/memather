import Navbar from '@/components/Navbar';
import Section from '@/components/Section';
import Link from 'next/link';

interface LinkButton {
  text: string;
  path: string;
}

const HomePage = () => {

  const practiceLinks: LinkButton[] = [
    { text: '×', path: '/practice/mu?a=2&b=12' },
    { text: '÷', path: '/practice/di?a=2&b=12' },
    { text: '+', path: '/practice/ad?a=2&b=12' },
    { text: '−', path: '/practice/su?a=2&b=12' },
    // { text: 'x²', path: '/practice/sq?a=2&b=12' }
  ];

  return (
    <div>
      <Navbar />
      <Section>
        <h1 className="pb-10 pt-6">Welcome, Donald!</h1>

        <div className='w-full flex flex-col items-start md:grid md:grid-cols-3 gap-5'>

          <div className="bg-surface rounded-xl px-5 py-4 w-full">
            <h2>Tutorial</h2>
            <p className="pb-3 text-md text-onsurface">
              Learn how to quickly do real-world calculations, going from the basics, all the way to the top.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link href="/learn" className="bg-muted rounded-lg flex justify-center items-center">
                <div className="text-xl text-center text-onsurface px-10 py-3">Tutorial</div>
              </Link>
            </div>
          </div>

          <div className="bg-surface rounded-xl px-5 py-4 w-full">
            <h2>Battles</h2>
            <p className="pb-3 text-md text-onsurface">
              Put your skills to the test by going head to head against real people around the globe.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link href="/battle" className="bg-muted rounded-lg flex justify-center items-center">
                <div className="text-xl text-center text-onsurface px-10 py-3">Classic</div>
              </Link>
            </div>
          </div>

          <div className="bg-surface rounded-xl px-5 py-4 w-full">
            <h2>Practice</h2>
            <p className="pb-3 text-md text-onsurface">
              Sharpen those skills of yours practicing different scenarios.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {practiceLinks.map((link, idx) => 
                <Link key={idx} href={link.path} className="bg-muted px-3 py-1 rounded-lg flex justify-center items-center">
                  <div className="text-4xl text-center pb-1.5 text-onsurface break-all">{link.text}</div>
                </Link>
              )}
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
};

export default HomePage;
