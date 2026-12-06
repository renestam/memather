import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a free MeMather account to learn mental math, customize your practice, and compete in 1v1 battles.",
  alternates: {
    canonical: "/register",
  },
};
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
