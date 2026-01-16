import Navbar from "@/components/Navbar";
import Link from "next/link";

interface LinkButton {
  text: string;
  path: string;
}

const HomePage = () => {

  const practiceLinks: LinkButton[] = [
    { text: 'Multiplication: 2-12', path: '/practice' },
    { text: 'Division: 2-12', path: '/practice' }
  ];

  return (
    <div>
      <Navbar />
      <div className='flex justify-center p-4 md:p-20'>
        <div className='max-w-5xl w-full flex flex-col items-center md:grid md:grid-cols-3 gap-5'>
          {/* <h1>This is MeMather!</h1> */}
          {/* <p>Some crazy shit is about to happen on this website, so buckle up!</p> */}
          {/* <p>/Arvid</p> */}

          <div className="flex flex-col justify-content items-center">
            <h2>Tutorial</h2>
            <p>This is the tutorial!</p>
          </div>

          <div>
            <h2>Practice</h2>
            <p>This is the practice!</p>

            <div className="flex flex-col gap-3">
              {practiceLinks.map((link, idx) => 
              <Link key={idx} href={link.path} className="bg-muted rounded-2xl flex justify-center items-center">
                <div className="text-xl text-center text-onsurface px-10 py-3">{link.text}</div>
              </Link>
            )}
            </div>
          </div>

          <div>
            <h2>Battles</h2>
            <p>Here are the battles!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
