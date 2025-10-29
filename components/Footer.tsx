
import React from 'react';
import { LogoIcon } from './Icons';

const Footer: React.FC = () => {
    const footerLinks = {
        Product: ['Overview', 'Features', 'Solutions', 'Pricing'],
        Company: ['About us', 'Careers', 'Press', 'News'],
        Resources: ['Blog', 'Newsletter', 'Events', 'Help center'],
        Social: ['Twitter', 'LinkedIn', 'Facebook', 'GitHub'],
    };

    const socialIcons = [
      { name: 'TikTok', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.43-2.88-1.59-1.92-2.3-4.42-2.06-6.81.22-2.3 1.52-4.47 3.39-5.85 1.88-1.38 4.34-1.96 6.51-1.62l.21 1.03c-1.61.17-3.22.65-4.49 1.62-1.27.97-2.01 2.45-2.01 3.98.01 1.71.93 3.38 2.34 4.31 1.18.77 2.61 1.01 4.02.73 1.42-.28 2.66-1.14 3.33-2.38.54-1.01.73-2.16.73-3.29.01-2.87-.01-5.74.02-8.61.01-1.07-.33-2.14-.93-3.07-.6-1-1.5-1.63-2.55-1.91-.95-.24-1.95-.24-2.93-.24-.22-1.31-.22-2.62-.21-3.93Z"/></svg> },
      { name: 'Twitter', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085a4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg> },
      { name: 'YouTube', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21.582 7.004c-.2-1.321-.86-2.48-2.118-2.68C17.3.98 12 .98 12 .98s-5.3.0-7.464 3.344C3.278 4.523 2.618 5.682 2.418 7.004 2.019 9.14 2.019 12 2.019 12s0 2.86.4 5.001c.2 1.32.86 2.479 2.118 2.679C6.7 23.02 12 23.02 12 23.02s5.3 0 7.464-3.34c1.258-.2 1.918-1.359 2.118-2.679.4-2.14.4-5 .4-5s0-2.86-.4-4.996zM10 15.354V8.646L15.333 12 10 15.354z"/></svg> },
      { name: 'Instagram', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg> },
    ];


    return (
        <footer className="bg-gray-900 text-gray-400">
            <div className="container mx-auto px-4 sm:px-6 py-12">
                {/* Top section with links */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Logo and company info */}
                    <div className="col-span-2 md:col-span-1">
                        <a href="#" className="flex items-center space-x-2 text-xl font-bold text-white mb-4">
                            <LogoIcon className="w-7 h-7 text-purple-400" />
                            <span>HackNest</span>
                        </a>
                        <p className="text-sm">A developer's sanctuary for coding challenges and growth.</p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h6 className="font-semibold text-gray-200 mb-4">{title}</h6>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-white transition-colors">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom section */}
                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
                    <div className="text-sm text-center sm:text-left">
                        &copy; {new Date().getFullYear()} HackNest. All rights reserved.
                    </div>
                    <div className="flex space-x-4 mt-4 sm:mt-0">
                        {socialIcons.map(social => (
                            <a key={social.name} href="#" aria-label={social.name} className="hover:text-white transition-colors">
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
