import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to your MeMather account to save your lesson progress, practice stats, and 1v1 battle rank.",
  alternates: {
    canonical: "/login",
  },
};
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import { SignIn } from "@clerk/nextjs";

const LoginPage = () => {
    return <>
        <div className="min-h-dvh flex flex-col justify-between">
            <div className="hidden">Sign in to your account on MeMather to improve your mental math skills! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

            <Navbar />

            <Section className="w-full flex flex-col items-center">
                <SignIn />
            </Section>

            <Footer />
        </div>
    </>;
}

export default LoginPage;
