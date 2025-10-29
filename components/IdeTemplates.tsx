
import React from 'react';

const IdeTemplates: React.FC = () => {
    const techLogos = [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
                    50+ Powerful In-Browser IDE Templates to Practice On
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-8">
                    {techLogos.map((logo, index) => (
                        <img key={index} src={logo} alt={`Tech logo ${index + 1}`} className="h-12 w-12 transition-transform duration-300 hover:scale-110" />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IdeTemplates;
