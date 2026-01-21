import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
// import PlasmaBackground from '@/components/PlasmaBackground';
import Section from '@/components/Section';
import Link from 'next/link';
import { Operator, operatorLabels } from './practice/config';

interface LinkButton {
  text: string;
  path: string;
  textClass?: string;
}

const HomePage = () => {

  const practiceLinks: LinkButton[] = [
    { text: operatorLabels[Operator.MUL], path: '/practice?a=c&b=2&c=14', textClass: 'text-4xl' },
    { text: operatorLabels[Operator.DIV], path: '/practice?a=d', textClass: 'text-4xl' },
    { text: operatorLabels[Operator.ADD], path: '/practice?a=a&b=11&c=99', textClass: 'text-4xl' },
    { text: operatorLabels[Operator.SUB], path: '/practice?a=b&b=11&c=99', textClass: 'text-4xl' },
    { text: operatorLabels[Operator.SQU], path: '/practice?a=e', textClass: 'text-3xl' },
    { text: 'Custom', path: '/practice', textClass: 'text-xl font-semibold' }
  ];

  return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Improve your mental math skills with MeMather! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

      {/* <div className="w-full h-full fixed -z-10">
        <PlasmaBackground 
          color="#28993d"
          speed={1}
          direction="forward"
          scale={0.75}
          opacity={0.05}
          mouseInteractive={true}
        />
      </div> */}

      <Navbar />

      <Section>
        <h1 className="pb-5 pl-3.5 md:pl-1 sm:pb-6 pt-6">Welcome, Donald!</h1>

        <div className='w-full flex flex-col items-start md:grid md:grid-cols-3 gap-5'>

          <div className="bg-surface rounded-xl px-5 py-4 w-full">
            <h2>Learn 📝</h2>
            <p className="pb-3 text-md text-onsurface">
              Learn how to quickly do real-world calculations, going from the basics, all the way to the top.
            </p>
            <div className="grid grid-cols-1 min-[24rem]:grid-cols-2 md:grid-cols-1 gap-2.5">
              <Link href="/learn" className="bg-muted hover:bg-muted-2 rounded-lg px-3 sm:px-4.5 py-3 flex flex-col justify-center items-center">
                <h3 className="text-xl text-center text-onsurface">All Courses</h3>
                <p className="text-center">An overview of all operators and difficulties.</p>
              </Link>
              <Link href="/learn" className="bg-muted hover:bg-muted-2 rounded-lg px-3 sm:px-4.5 py-3 flex flex-col justify-center items-center">
                <h3 className="text-xl text-center text-onsurface ">Next Step</h3>
                <p className="text-center">Pick up where you last left off.</p>
              </Link>
            </div>
          </div>

          <div className="bg-surface rounded-xl px-5 py-4 w-full">
            <h2>Practice 🏋️</h2>
            <p className="pb-3 text-md text-onsurface">
              Sharpen those skills of yours by practicing different methods and scenarios.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {practiceLinks.map((link, idx) => 
                <Link key={idx} href={link.path} className="bg-muted hover:bg-muted-2 px-3 py-1 rounded-lg flex justify-center items-center">
                  <div className={`${link.textClass || 'text-4xl'} text-center pb-1.5 text-onsurface break-all`}>
                    {link.text}
                  </div>
                </Link>
              )}
            </div>
          </div>

          <div className="bg-surface rounded-xl px-5 py-4 w-full">
            <h2>Battles ⚔️</h2>
            <p className="pb-3 text-md text-onsurface">
              Put your skills to the test by going head to head against real people around the globe.
            </p>
            <div className="grid grid-cols-1 min-[24rem]:grid-cols-2 md:grid-cols-1 gap-2.5">
              <Link href="/battle" className="bg-muted hover:bg-muted-2 rounded-lg px-3 sm:px-4.5 py-3 flex flex-col justify-center items-center">
                <h3 className="text-xl text-onsurface ">Survival</h3>
                <p className="text-center">Most questions right in 2 minutes wins. 3 strikes and you&apos;re out.</p>
              </Link>
              <Link href="/battle" className="bg-muted hover:bg-muted-2 rounded-lg px-3 sm:px-4.5 py-3 flex flex-col justify-center items-center no-underline">
                <h3 className="text-xl text-onsurface">Quickfire</h3>
                <p className="text-center">First to answer gets a point. Best of 15 points is victorious.</p>
              </Link>
            </div>
          </div>

        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default HomePage;
