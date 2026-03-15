import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import { SignUp } from "@clerk/nextjs";

const RegisterPage = () => {
    return <>
        <div className="min-h-dvh flex flex-col justify-between">
            <div className="hidden">Register an account on MeMather to improve your mental math skills! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

            <Navbar />

            <Section className="w-full flex flex-col items-center">
                <SignUp />
            </Section>

            <Footer />
        </div>
    </>;
};

export default RegisterPage;
