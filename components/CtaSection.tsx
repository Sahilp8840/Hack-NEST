
import React from 'react';

const CtaSection: React.FC = () => {
    return (
        <section className="bg-purple-700">
            <div className="container mx-auto px-4 sm:px-6 py-16 md:py-24 text-center text-white">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                        Get started with HackNest
                    </h2>
                    <a href="#" className="inline-block px-8 py-3 bg-white text-purple-700 font-bold rounded-lg hover:bg-gray-200 transition-colors">
                        Sign up for free
                    </a>
                </div>
                <div className="mt-12 max-w-4xl mx-auto">
                    <img src="https://picsum.photos/seed/dashboard/900/500" alt="HackNest dashboard" className="rounded-xl shadow-2xl" />
                </div>
            </div>
        </section>
    );
};

export default CtaSection;
