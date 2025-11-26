import React from 'react';
import AboutHero from '../components/about/AboutHero';
import StoryTimeline from '../components/about/StoryTimeline';
import MissionVision from '../components/about/MissionVision';
import ValuesGrid from '../components/about/ValuesGrid';
import TeamSection from '../components/about/TeamSection';
import ImpactStats from '../components/about/ImpactStats';

const About = () => {
    return (
        <div className="flex flex-col">
            <AboutHero />
            <StoryTimeline />
            <MissionVision />
            <ValuesGrid />
            <TeamSection />
            <ImpactStats />
        </div>
    );
};

export default About;
