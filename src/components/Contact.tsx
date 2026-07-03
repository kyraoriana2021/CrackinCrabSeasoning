import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-brand-dark py-24 sm:py-32 border-b border-brand-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-display font-bold tracking-wide text-brand-light sm:text-4xl uppercase">Ready to Order?</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-light/60">
            Contact us today for retail orders, wholesale inquiries, or any questions about our premium blends.
          </p>
        </div>

        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-brand-surface p-10 border border-brand-light/10">
            <h3 className="text-xs uppercase tracking-[0.3em] text-brand-light/40 mb-6 font-bold">Contact Information</h3>
            
            <dl className="space-y-6 text-sm leading-6 text-brand-light/50">
              <div className="flex gap-x-4 items-start">
                <dt className="flex-none mt-1">
                  <span className="sr-only">Telephone</span>
                  <Phone className="h-5 w-5 text-brand-red" aria-hidden="true" />
                </dt>
                <dd>
                  <a className="text-brand-light hover:text-brand-red font-bold text-base transition-colors" href="tel:7066094596">
                    (706) 609-4596
                  </a>
                  <p className="mt-1">Call us to place an order</p>
                </dd>
              </div>
              
              <div className="flex gap-x-4 items-start">
                <dt className="flex-none mt-1">
                  <span className="sr-only">WhatsApp</span>
                  <MessageCircle className="h-5 w-5 text-brand-red" aria-hidden="true" />
                </dt>
                <dd>
                  <a className="text-brand-light hover:text-brand-red font-bold text-base transition-colors" href="https://wa.me/17066094596" target="_blank" rel="noopener noreferrer">
                    Message on WhatsApp
                  </a>
                  <p className="mt-1">Quick responses for your convenience</p>
                </dd>
              </div>

              <div className="flex gap-x-4 items-start">
                <dt className="flex-none mt-1">
                  <span className="sr-only">Email</span>
                  <Mail className="h-5 w-5 text-brand-red" aria-hidden="true" />
                </dt>
                <dd>
                  <a className="text-brand-light hover:text-brand-red font-bold text-base break-all transition-colors" href="mailto:crackincrabseasoning@gmail.com">
                    crackincrabseasoning@gmail.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Business Hours */}
          <div className="bg-brand-surface-light p-10 border border-brand-light/10 flex flex-col justify-between">
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-brand-light/40 mb-6 font-bold">Business Hours</h3>
              
              <dl className="space-y-4 text-sm leading-6 text-brand-light/50">
                <div className="flex justify-between border-b border-brand-light/10 pb-4">
                  <dt>Monday - Friday</dt>
                  <dd className="font-bold text-brand-light">9:00 AM — 5:00 PM</dd>
                </div>
                <div className="flex justify-between border-b border-brand-light/10 pb-4">
                  <dt>Saturday</dt>
                  <dd className="font-bold text-brand-light">10:00 AM — 3:00 PM</dd>
                </div>
                <div className="flex justify-between border-b border-brand-light/10 pb-4">
                  <dt>Sunday</dt>
                  <dd className="font-bold text-brand-light/30">CLOSED</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="font-bold text-brand-red">Online Orders</dt>
                  <dd className="font-bold text-brand-light">24/7</dd>
                </div>
              </dl>
            </div>
            
            <div className="mt-10">
              <a
                href="tel:7066094596"
                className="flex w-full items-center justify-center gap-2 bg-brand-red text-brand-light px-5 py-4 rounded-sm text-sm uppercase tracking-widest font-bold hover:bg-brand-banner transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call Now to Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
