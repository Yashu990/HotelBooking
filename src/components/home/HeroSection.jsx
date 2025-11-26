import React from 'react';

const HeroSection = () => {
    return (
        <section className="relative bg-softRose/30 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brandCoral/5 rounded-l-full transform translate-x-1/3"></div>

            <div className="container mx-auto px-4 py-20 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <div className="space-y-8">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight text-charcoal">
                        Your Home. <br />
                        Your Rules. <br />
                        <span className="text-brandCoral">Your Community.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-charcoal/80 max-w-lg leading-relaxed">
                        Premium living spaces designed exclusively for ambitious women who refuse to compromise on safety, style, or comfort.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-brandCoral text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg shadow-brandCoral/20">
                            Book Virtual Tour
                        </button>
                        <button className="border-2 border-charcoal text-charcoal px-8 py-4 rounded-full font-medium text-lg hover:bg-charcoal hover:text-white transition-colors">
                            Explore Locations
                        </button>
                    </div>

                    {/* Trust indicator */}
                    <div className="pt-4 flex items-center gap-4 text-sm font-medium text-charcoal/60">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <p>Trusted by 2,000+ residents</p>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-500">
                        <img
                            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80"
                            alt="Women co-living community"
                            className="w-full h-[500px] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                        <div className="bg-green-100 p-2 rounded-full text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-bold uppercase">Safety First</p>
                            <p className="text-sm font-bold text-charcoal">Biometric Access</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
