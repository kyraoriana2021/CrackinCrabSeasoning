import { ShieldCheck, Award, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-brand-surface border-b border-brand-surface-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-display font-bold tracking-wide text-brand-light sm:text-5xl uppercase">The Standard in Seafood Flavor</h2>
          <p className="mt-6 text-lg leading-relaxed text-brand-light/60">
            At Crackin Crab Seasoning LLC, we believe that great seafood deserves extraordinary flavor. Our premium blends are meticulously crafted to deliver the perfect balance of heat, savory depth, and aromatic spices.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          <div className="flex flex-col bg-brand-surface-light p-8 border border-brand-light/10 hover:bg-brand-dark/50 transition-colors">
            <Award className="h-10 w-10 text-brand-red mb-5" />
            <h3 className="text-lg font-bold leading-7 text-brand-light uppercase">Premium Quality</h3>
            <p className="mt-4 flex-auto text-sm leading-6 text-brand-light/50">
              We source top-tier ingredients to ensure every batch of our seasoning meets the highest standards for flavor and consistency.
            </p>
          </div>
          
          <div className="flex flex-col bg-brand-surface-light p-8 border border-brand-light/10 hover:bg-brand-dark/50 transition-colors">
            <ShieldCheck className="h-10 w-10 text-brand-red mb-5" />
            <h3 className="text-lg font-bold leading-7 text-brand-light uppercase">Trusted by Professionals</h3>
            <p className="mt-4 flex-auto text-sm leading-6 text-brand-light/50">
              From backyard boils to commercial kitchens, our wholesale and retail options ensure you have the exact quantity you need, whenever you need it.
            </p>
          </div>
          
          <div className="flex flex-col bg-brand-surface-light p-8 border border-brand-light/10 hover:bg-brand-dark/50 transition-colors">
            <Clock className="h-10 w-10 text-brand-red mb-5" />
            <h3 className="text-lg font-bold leading-7 text-brand-light uppercase">Always Available</h3>
            <p className="mt-4 flex-auto text-sm leading-6 text-brand-light/50">
              Our online ordering system is open 24/7. Place your order at your convenience, and let us handle the rest.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
