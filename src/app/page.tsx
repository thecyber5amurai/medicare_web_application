import HeroSection from "./components/landing/HeroSection";
import SpecializedUnits from "./components/landing/Departments";
import Specialists from "./components/landing/SpecialistCard"
import ProcessSection from "./components/landing/ProcessSection";
import AboutSection from "./components/landing/AboutSection";
import ConsultationSection from "./components/landing/Consultation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Home - MediCare",
}

export default function Home() {
    return (
        <>
            <HeroSection />
            <SpecializedUnits />
            <Specialists />
            <ProcessSection />
            <AboutSection />
            <ConsultationSection />
        </>
    );
}