import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustStrip from '../components/home/TrustStrip';
import FeaturedRooms from '../components/home/FeaturedRooms';
import WhyStayZah from '../components/home/WhyStayZah';
import CommunityHighlight from '../components/home/CommunityHighlight';
import LocationsPreview from '../components/home/LocationsPreview';
import ServicesList from '../components/home/ServicesList';
import PartnerCTA from '../components/home/PartnerCTA';

const Home = () => {
    return (
        <div className="flex flex-col gap-0">
            <HeroSection />
            <TrustStrip />
            <FeaturedRooms />
            <WhyStayZah />
            <CommunityHighlight />
            <LocationsPreview />
            <ServicesList />
            <PartnerCTA />
        </div>
    );
};

export default Home;
