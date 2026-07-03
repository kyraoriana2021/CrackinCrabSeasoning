import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Products', href: '/products' },
    { name: 'Services', href: '/#services' },
    { name: 'About', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-brand-surface">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5 flex items-center gap-3">
            <img src="/logo.png" alt="Crackin' Crab Logo" className="h-12 w-auto object-contain drop-shadow-md" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling!.classList.remove('hidden'); e.currentTarget.nextElementSibling!.classList.add('flex'); }} />
            <div className="hidden items-center gap-3">
              <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center font-bold text-brand-light text-xl border border-brand-surface-light">CC</div>
              <h1 className="text-2xl font-display tracking-wide uppercase font-bold text-brand-red drop-shadow-sm">Crackin' Crab<span className="text-brand-light ml-2 text-sm font-sans uppercase tracking-widest font-normal hidden sm:inline">Seasoning</span></h1>
            </div>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-brand-light"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {isMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12 items-center">
          {navigation.map((item) => (
            <a key={item.name} href={item.href} className="text-xs uppercase tracking-[0.2em] font-medium text-brand-light hover:text-brand-red transition-colors">
              {item.name}
            </a>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center space-x-6">
          <a
            href="/#contact"
            className="bg-brand-red px-5 py-2 rounded-full text-xs uppercase tracking-[0.2em] font-medium text-brand-light hover:bg-brand-banner transition-colors"
          >
            706.609.4596
          </a>
        </div>
      </nav>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-brand-dark border-b border-brand-surface">
          <div className="space-y-1 px-6 pb-6 pt-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-xs uppercase tracking-[0.2em] font-medium text-brand-light hover:bg-brand-surface"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/products"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-xs uppercase tracking-[0.2em] font-medium text-brand-light shadow-sm hover:bg-brand-banner"
            >
              Order Today
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
