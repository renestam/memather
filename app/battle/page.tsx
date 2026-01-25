import Card from "@/components/Card";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Link from "next/link";

const Users = () => {
  return <div className="min-h-dvh flex flex-col justify-between">
        <Navbar />

        <Section>
            <h1 className="pl-3.5 md:pl-1 pb-4 sm:pb-6">Battles</h1>
            <Card title="Battles ⚔️">
            <p className="pb-3 text-md text-onsurface">
              Put your skills to the test by going head to head against real people around the globe.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link href="/battle" className="bg-muted hover:bg-primary border-2 border-primary text-onmuted rounded-lg px-3 sm:px-4.5 py-3 flex flex-col justify-center items-center">
                <h3 className="text-xl text-onmuted ">Survival</h3>
                <p className="text-center text-onmuted">Most questions right in 2 minutes wins. 3 strikes and you&apos;re out.</p>
              </Link>
              <Link href="/battle" className="bg-muted hover:bg-primary border-2 border-primary text-onmuted rounded-lg px-3 sm:px-4.5 py-3 flex flex-col justify-center items-center">
                <h3 className="text-xl text-onmuted">Quickfire</h3>
                <p className="text-center text-onmuted">First to answer gets a point. Best of 15 points is victorious.</p>
              </Link>
            </div>
          </Card>
        </Section>

        <Footer />
    </div>;
}

export default Users;
