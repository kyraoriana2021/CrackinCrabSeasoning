export default function Footer() {
  return (
    <footer className="bg-brand-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="pt-8 border-t border-brand-light/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] uppercase tracking-widest text-brand-light/30">
            &copy; {new Date().getFullYear()} Crackin Crab Seasoning LLC
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-brand-red shadow-[0_0_8px_var(--color-brand-red)]"></div>
            <span className="text-[10px] uppercase tracking-widest text-brand-light/60">Accepting Orders</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
