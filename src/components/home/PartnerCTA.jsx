import React from 'react';

const PartnerCTA = () => {
    return (
        <section className="py-20 bg-charcoal text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Partner with StayZah</h2>
                <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">
                    Transform your property into a premium co-living space. We handle operations, marketing, and community management while you earn steady returns.
                </p>
                <button className="bg-white text-charcoal px-8 py-4 rounded-full font-medium text-lg hover:bg-brandCoral hover:text-white transition-colors">
                    Become a Partner
                </button>
            </div>
        </section>
    );
};

export default PartnerCTA;
