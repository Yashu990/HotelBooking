import React from 'react';

const AboutHero = () => {
    return (
        <section className="relative bg-gradient-to-br from-softRose via-white to-mutedSand py-20 md:py-32">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-6">
                    Built By Women, <span className="text-brandCoral">For Women</span>
                </h1>
                <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed">
                    StayZah was born from a simple truth: every woman deserves a home where she feels safe,
                    empowered, and surrounded by a community that uplifts her. We're not just building spaces;
                    we're creating sanctuaries where ambitions thrive and friendships flourish.
                </p>
            </div>
        </section>
    );
};

export default AboutHero;
