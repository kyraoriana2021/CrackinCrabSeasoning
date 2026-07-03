import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    name: 'Regular',
    description: 'Our classic coastal flavor profile perfect for any seafood.',
    options: [
      { size: '4 oz', price: '$10.50' },
      { size: '6 oz', price: '$13.50' },
      { size: 'Combo (4 oz + 6 oz)', price: '$22.99' },
    ]
  },
  {
    name: 'Mild',
    description: 'All the rich, savory flavor with just a hint of heat.',
    options: [
      { size: '4 oz', price: '$10.50' },
      { size: '6 oz', price: '$13.50' },
      { size: 'Combo (4 oz + 6 oz)', price: '$22.99' },
    ]
  },
  {
    name: 'Spicy',
    description: 'Turn up the heat with our bold, fiery cajun mix.',
    options: [
      { size: '4 oz', price: '$10.50' },
      { size: '6 oz', price: '$13.50' },
      { size: 'Combo (4 oz + 6 oz)', price: '$22.99' },
    ]
  },
  {
    name: 'Mix Flavors',
    description: 'Can\'t decide? Get a custom mix of our best blends.',
    options: [
      { size: '4 oz', price: '$10.50' },
      { size: '6 oz', price: '$13.50' },
      { size: 'Combo (4 oz + 6 oz)', price: '$22.99' },
    ]
  }
];

export default function Products() {
  return (
    <section id="products" className="bg-brand-dark pt-32 pb-24 sm:pt-40 sm:pb-32 border-b border-brand-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-display font-bold tracking-wide text-brand-light sm:text-4xl uppercase">Shop Our Blends</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-light/60">
            Choose your perfect flavor profile. Available in multiple sizes for your next boil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product) => (
            <div key={product.name} className="bg-brand-surface border border-brand-light/10 p-8 flex flex-col hover:border-brand-red/50 transition-colors">
              <h3 className="text-2xl font-display text-brand-red mb-2 uppercase tracking-wide">{product.name}</h3>
              <p className="text-brand-light/60 text-sm mb-8 flex-grow">{product.description}</p>
              
              <div className="space-y-3">
                {product.options.map((option) => (
                  <div key={option.size} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 p-4 bg-brand-surface-light border border-brand-light/5 hover:border-brand-red/30 transition-colors">
                    <span className="font-bold text-brand-light whitespace-nowrap">{option.size}</span>
                    <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                      <span className="text-brand-red font-bold text-lg">{option.price}</span>
                      <Link 
                        to={`/checkout?product=${encodeURIComponent(product.name)}&size=${encodeURIComponent(option.size)}&price=${encodeURIComponent(option.price)}`}
                        className="flex items-center gap-2 bg-brand-red/10 text-brand-red px-3 py-2 text-xs uppercase tracking-widest font-bold hover:bg-brand-red hover:text-brand-light transition-colors" 
                        aria-label={`Order ${product.name} ${option.size}`}
                      >
                        Order
                        <ShoppingCart className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
