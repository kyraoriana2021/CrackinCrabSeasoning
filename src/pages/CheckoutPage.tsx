import { useLocation, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function CheckoutPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  const product = searchParams.get('product') || 'Crackin Crab Seasoning';
  const size = searchParams.get('size') || 'Standard Size';
  const price = searchParams.get('price') || '$0.00';
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-12 px-6">
        <div className="max-w-md w-full bg-brand-surface border border-brand-surface-light p-8 text-center">
          <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-display font-bold text-brand-light mb-4 uppercase">Order Confirmed!</h2>
          <p className="text-brand-light/70 mb-8">
            Thank you for your order. We've received your payment and will begin processing your {product} ({size}) right away.
          </p>
          <Link
            to="/products"
            className="inline-flex justify-center items-center gap-2 bg-brand-red text-brand-light px-8 py-4 rounded-sm text-sm uppercase tracking-widest font-bold hover:bg-brand-banner transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <Link to="/products" className="inline-flex items-center gap-2 text-brand-light/60 hover:text-brand-red transition-colors mb-8 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Info */}
            <div className="bg-brand-surface p-8 border border-brand-surface-light">
              <h2 className="text-xl font-display uppercase text-brand-light mb-6 tracking-wide">Contact Information</h2>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-brand-light/80 mb-2">Email Address</label>
                  <input type="email" id="email" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-light/80 mb-2">Phone Number</label>
                  <input type="tel" id="phone" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="(555) 555-5555" />
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-brand-surface p-8 border border-brand-surface-light">
              <h2 className="text-xl font-display uppercase text-brand-light mb-6 tracking-wide">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-sm font-medium text-brand-light/80 mb-2">Full Name</label>
                  <input type="text" id="name" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="John Doe" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-brand-light/80 mb-2">Street Address</label>
                  <input type="text" id="address" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="123 Main St" />
                </div>
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-brand-light/80 mb-2">City</label>
                  <input type="text" id="city" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="City" />
                </div>
                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-brand-light/80 mb-2">State / Province</label>
                  <input type="text" id="state" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="State" />
                </div>
                <div>
                  <label htmlFor="zip" className="block text-sm font-medium text-brand-light/80 mb-2">ZIP / Postal Code</label>
                  <input type="text" id="zip" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="12345" />
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-brand-surface p-8 border border-brand-surface-light">
              <h2 className="text-xl font-display uppercase text-brand-light mb-6 tracking-wide flex items-center gap-3">
                Payment Details <CreditCard className="w-5 h-5 text-brand-light/50" />
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label htmlFor="cardName" className="block text-sm font-medium text-brand-light/80 mb-2">Name on Card</label>
                  <input type="text" id="cardName" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="John Doe" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-brand-light/80 mb-2">Card Number</label>
                  <input type="text" id="cardNumber" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="0000 0000 0000 0000" />
                </div>
                <div>
                  <label htmlFor="exp" className="block text-sm font-medium text-brand-light/80 mb-2">Expiration Date</label>
                  <input type="text" id="exp" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="MM/YY" />
                </div>
                <div>
                  <label htmlFor="cvc" className="block text-sm font-medium text-brand-light/80 mb-2">CVC</label>
                  <input type="text" id="cvc" required className="w-full bg-brand-dark border border-brand-light/20 rounded-sm px-4 py-3 text-brand-light focus:outline-none focus:border-brand-red transition-colors" placeholder="123" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full flex justify-center items-center gap-2 bg-brand-red text-brand-light px-10 py-5 rounded-sm text-sm uppercase tracking-widest font-bold hover:bg-brand-banner transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : `Pay ${price}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-brand-surface p-8 border border-brand-surface-light sticky top-32">
            <h2 className="text-xl font-display uppercase text-brand-light mb-6 tracking-wide">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-start pb-4 border-b border-brand-light/10">
                <div>
                  <h3 className="font-bold text-brand-light uppercase tracking-wide">{product}</h3>
                  <p className="text-brand-light/60 text-sm mt-1">Size: {size}</p>
                </div>
                <span className="font-bold text-brand-light">{price}</span>
              </div>
              
              <div className="flex justify-between items-center text-brand-light/70 text-sm">
                <span>Subtotal</span>
                <span>{price}</span>
              </div>
              <div className="flex justify-between items-center text-brand-light/70 text-sm">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="flex justify-between items-center text-brand-light/70 text-sm">
                <span>Taxes</span>
                <span>$0.00</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-brand-light/10">
              <span className="font-bold text-brand-light uppercase tracking-wide text-lg">Total</span>
              <span className="font-bold text-brand-red text-2xl">{price}</span>
            </div>
            
            <div className="mt-8 flex items-center gap-3 text-brand-light/50 text-xs">
              <ShieldCheck className="w-4 h-4 text-brand-red" />
              <p>Secure checkout. Your data is encrypted and protected.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
