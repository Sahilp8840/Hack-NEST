
import React from 'react';

interface FeatureCardProps {
    title: string;
    description: string;
    buttonText: string;
    imageUrl: string;
    imageAlt: string;
    reverse?: boolean;
    tag?: string;
    tagColor?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, buttonText, imageUrl, imageAlt, reverse = false, tag, tagColor }) => {
    const flexDirection = reverse ? 'md:flex-row-reverse' : 'md:flex-row';
    return (
        <div className={`flex flex-col ${flexDirection} items-center gap-8 md:gap-16 py-12`}>
            <div className="md:w-1/2 text-center md:text-left">
                {tag && (
                    <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-4 ${tagColor || 'bg-yellow-200 text-yellow-800'}`}>
                        {tag}
                    </span>
                )}
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
                <p className="text-gray-400 mb-6">{description}</p>
                <a href="#" className="inline-block px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                    {buttonText}
                </a>
            </div>
            <div className="md:w-1/2">
                <img src={imageUrl} alt={imageAlt} className="rounded-lg shadow-2xl shadow-purple-900/20" />
            </div>
        </div>
    );
};

const Features: React.FC = () => {
    return (
        <div className="relative">
            {/* Angled Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[#111827] transform -skew-y-3 z-0"></div>
            
            <div className="relative z-10">
                <div className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
                    {/* First Feature Block (on white background before the dark section starts) */}
                    <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24 pt-12 text-gray-800">
                         <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full mb-4 bg-yellow-200 text-yellow-800">
                           NEW
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why HackNest?</h2>
                        <p className="text-gray-600 mb-6">
                            Improving yourself isn't about simply recognizing your flaws. At HackNest, it's a core belief that the best way to grow is to challenge yourself. We provide the tools to help you harness the power of a global developer community united by a passion for coding.
                        </p>
                        <a href="#" className="inline-block px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                            Start Your Journey
                        </a>
                    </div>

                    {/* Feature Cards on Dark Background */}
                    <div className="space-y-24">
                        <FeatureCard
                            title="Pinpoint just practice improve your weak areas"
                            description="Our smart identifier helps you find your weak spots. Based on your performance, we provide insights on what matters most to your development and success."
                            buttonText="Analyze Profile"
                            imageUrl="https://picsum.photos/seed/feature1/600/400"
                            imageAlt="Analytics dashboard showing user weaknesses"
                            tag="All-around"
                            tagColor="bg-blue-200 text-blue-800"
                        />
                         <FeatureCard
                            title="Participate in Contests and reflect yourself"
                            description="HackNest offers a vibrant and grounding platform where developers worldwide unite to push their limits. Join our dynamic programming contests to conquer any coding obstacle, with challenges designed to sharpen your skills for your career."
                            buttonText="See Contests"
                            imageUrl="https://picsum.photos/seed/feature2/600/400"
                            imageAlt="Contest leaderboard"
                            reverse={true}
                        />
                         <FeatureCard
                            title="Focus on what really matters - development"
                            description="Solve coding problems and read articles. Get real-world problems a developer would encounter on the job. Our content will prepare you for your next interview."
                            buttonText="Take a demo"
                            imageUrl="https://picsum.photos/seed/feature3/600/400"
                            imageAlt="In-browser IDE screenshot"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;
