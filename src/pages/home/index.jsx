// src/pages/HomePage.jsx
import React from "react";
import HeroSection from "../../components/HeroSection";
import CompanyIntroduction from "../../components/CompanyIntroduction";
import OurContainers from "../../components/OurContainers";
import AnimatedTransit from "../../components/AnimatedTransit";
import ProcessScroller from "../../components/ProcessScroller";
import FactoryShowcase from "../../components/FactoryShowcase";
import OurExpertise from "../../components/OurExpertise";
import MinimalFeatures from "../../components/MinimalFeatures";
import Testimonials from "../../components/Testimonials";


export default function HomePage() {
    return (
        <>
            <HeroSection />
            <CompanyIntroduction />
            <OurContainers />
            <AnimatedTransit />
            <ProcessScroller />
            <FactoryShowcase />
            <OurExpertise />
            <MinimalFeatures />
            <Testimonials />
        </>
    );
}