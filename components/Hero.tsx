
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AiPromptFormValues, AiPromptSchema } from '../types';
import { JsIcon, PythonIcon, JavaIcon, SwallowIcon, CppIcon, HourglassIcon } from './Icons';

const Hero: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<AiPromptFormValues>({
        resolver: zodResolver(AiPromptSchema),
    });

    const onSubmit: SubmitHandler<AiPromptFormValues> = data => {
        console.log('AI Prompt:', data.prompt);
        alert(`Searching for: ${data.prompt}`);
    };

    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32 bg-[#1e143f]">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#5833b8] via-[#332265] to-[#1e143f]"></div>
            
            {/* Floating Icons */}
            <div className="absolute inset-0 z-10 opacity-30">
                <JsIcon className="absolute top-[10%] left-[5%] w-16 h-16 animate-pulse" />
                <PythonIcon className="absolute top-[20%] right-[8%] w-20 h-20 animate-pulse delay-500" />
                <JavaIcon className="absolute bottom-[15%] left-[10%] w-24 h-24 opacity-50 animate-pulse delay-1000" />
                <CppIcon className="absolute bottom-[25%] right-[15%] w-16 h-16 animate-pulse delay-700" />
                <HourglassIcon className="absolute top-[50%] left-[50%] w-12 h-12 text-purple-400 -translate-x-1/2 -translate-y-1/2 animate-spin-slow"/>
                <SwallowIcon className="absolute top-[15%] left-[30%] w-12 h-12 text-white/50" />
                <SwallowIcon className="absolute top-[18%] left-[32%] w-8 h-8 text-white/40 transform scale-x-[-1]" />
                <SwallowIcon className="absolute top-[65%] right-[25%] w-14 h-14 text-white/60 transform" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-20">
                <div className="max-w-3xl mx-auto text-center text-white">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter mb-4">
                        Don't just build. <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">Build.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-8">
                        Unlock your potential, solve challenges, and become a part of a developer's sanctuary.
                    </p>
                    
                    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                        <div className="flex items-center">
                            <label htmlFor="ai-prompt" className="flex-shrink-0 text-sm font-medium px-4 text-gray-300">HackNest AI</label>
                            <input
                                id="ai-prompt"
                                type="text"
                                {...register('prompt')}
                                placeholder="Solve me: 10 problems on Array"
                                className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none border-l border-white/20 pl-4"
                            />
                            <button type="submit" className="ml-4 px-6 py-2 bg-white text-gray-900 font-semibold rounded-md hover:bg-gray-200 transition-colors">
                                Solve
                            </button>
                        </div>
                         {errors.prompt && <p className="text-red-400 text-sm mt-2 text-left pl-32">{errors.prompt.message}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Hero;
