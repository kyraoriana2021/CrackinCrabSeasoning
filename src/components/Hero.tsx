import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand-surface to-brand-dark pt-32 pb-16 lg:pt-48 lg:pb-32 border-b border-brand-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <span className="inline-block text-brand-red font-display tracking-widest text-xl">
              GET CRACKIN'
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display leading-[1] tracking-wide mb-6 text-brand-light drop-shadow-sm">
            TASTE THE <span className="text-brand-red">ART</span> OF THE BOIL.
          </h1>
          
          <p className="mt-6 text-lg leading-relaxed text-brand-light/70 max-w-lg mx-auto">
            Experience the finest Crab Boil, Shrimp, and All-Purpose Cajun blends. 
            Crafted for those who demand the perfect balance of spice and rich, savory taste.
          </p>
          
          <div className="mt-10 flex items-center justify-center gap-4 flex-col sm:flex-row">
            <a
              href="/products"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-brand-red text-brand-light px-10 py-5 rounded-sm text-sm uppercase tracking-widest font-bold border-b-4 border-brand-banner hover:bg-brand-banner transition-colors"
            >
              Order Today
            </a>
            <a
              href="/products"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 border border-brand-light/30 text-brand-light px-10 py-5 rounded-sm text-sm uppercase tracking-widest font-bold hover:bg-brand-light/5 transition-colors"
            >
              View Our Blends
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          
          <div className="mt-14 border-t border-brand-surface pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-left">
            <div className="space-y-1">
              <p className="text-brand-red font-bold uppercase text-[10px] tracking-widest">Flavor Profile</p>
              <p className="text-sm italic font-serif text-brand-light">Cajun & Coastal Blend</p>
            </div>
            <div className="space-y-1">
              <p className="text-brand-red font-bold uppercase text-[10px] tracking-widest">Availability</p>
              <p className="text-sm italic font-serif text-brand-light">Online Orders 24/7</p>
            </div>
            <div className="space-y-1">
              <p className="text-brand-red font-bold uppercase text-[10px] tracking-widest">Order Type</p>
              <p className="text-sm italic font-serif text-brand-light">Wholesale & Retail</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
