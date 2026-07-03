const features = [
  {
    name: 'Crab Boil Seasoning',
    description: 'Our signature blend packed with bold, authentic flavors designed to make your next crab boil unforgettable.',
    icon: '01',
  },
  {
    name: 'Shrimp & Seafood Blends',
    description: 'Perfectly balanced spices that enhance the natural sweetness of shrimp and delicate seafood.',
    icon: '02',
  },
  {
    name: 'All-Purpose Cajun',
    description: 'A versatile, premium Cajun seasoning that adds the perfect kick to meats, vegetables, and everyday meals.',
    icon: '03',
  },
  {
    name: 'Wholesale & Retail',
    description: 'Available in bulk for restaurants and caterers, or in consumer sizes for the home chef. Order online 24/7.',
    icon: '04',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-brand-surface border-b border-brand-surface-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h3 className="text-xs uppercase tracking-[0.3em] text-brand-light/40 mb-6 font-bold">Main Services</h3>
          <p className="mt-2 text-3xl font-display tracking-wide text-brand-light sm:text-4xl">
            PREMIUM SEAFOOD SEASONINGS
          </p>
          <p className="mt-6 text-lg leading-8 text-brand-light/60">
            We use only the highest quality spices to craft blends that bring out the best in your seafood. No shortcuts, just pure flavor.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-12 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.name} className="flex items-start space-x-6">
                <span className="text-brand-red font-display italic text-3xl leading-none">
                  {feature.icon}
                </span>
                <div className="flex-1">
                  <dt className="text-lg font-bold text-brand-light mb-2">
                    {feature.name}
                  </dt>
                  <dd className="text-sm leading-6 text-brand-light/50">
                    {feature.description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
