
import React from 'react';

const Partners: React.FC = () => {
  const partners = ['PALANTIR', 'ATLASSIAN', 'Bloomberg', 'VMware', 'stripe', 'Goldman Sachs', 'Adobe', 'LinkedIn'];

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
          Our Global Partners
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:gap-x-12">
          {partners.map((partner) => (
            <div key={partner} className="text-gray-400 font-bold text-xl grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
