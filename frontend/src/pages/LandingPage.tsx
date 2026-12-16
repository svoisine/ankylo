/**
 * 
 * landing page composition. pure layout - all logic lives in the sections
 * and their hooks
 * 
 */

import HeroSection from '../components/landing/HeroSection';
import FeaturedPlayersSection from '../components/landing/FeaturedPlayersSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import ProjectionsTeaser from '../components/landing/ProjectionsTeaser';

export default function LandingPage() {
    return (
        <>
            <HeroSection />
            <FeaturedPlayersSection />
            <HowItWorksSection />
            <ProjectionsTeaser />
        </>
    );
}