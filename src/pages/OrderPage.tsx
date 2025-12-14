import { ShoppingBag, Bike, Store, DollarSign, Clock } from 'lucide-react';

export default function OrderPage() {
  return (
    <div className="pt-20">
      <section className="relative py-20 bg-gradient-to-br from-red-900 via-amber-900 to-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-amber-400">
              Order Online
            </h1>
            <p className="text-xl md:text-2xl text-stone-200">
              Get our authentic Cantonese BBQ delivered to your door or pick up
              at the restaurant
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-amber-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl p-8 md:p-12 shadow-2xl mb-12 border-4 border-amber-600">
            <div className="flex items-center justify-center mb-6">
              <DollarSign size={48} className="text-red-900" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-red-900 text-center mb-4">
              Save Money — Order Direct!
            </h2>
            <p className="text-xl text-red-900 text-center mb-8">
              Order pickup through Toast and pay{' '}
              <span className="font-bold">ZERO FEES</span>. More savings for you,
              more support for our family business!
            </p>
            <div className="flex justify-center">
              <a
                href="https://www.toasttab.com/go-duck-yourself"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-red-900 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-red-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Store size={28} />
                <span>Order Pickup via Toast (No Fees)</span>
              </a>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Or Get It Delivered
            </h2>
            <p className="text-xl text-stone-600">
              Choose your favorite delivery platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="https://www.ubereats.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-200 border-2 border-stone-200 hover:border-green-500 group"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Bike size={40} className="text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 text-center mb-2">
                Uber Eats
              </h3>
              <p className="text-stone-600 text-center mb-4">
                Fast delivery through Uber Eats
              </p>
              <div className="text-center">
                <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
                  Order Now →
                </span>
              </div>
            </a>

            <a
              href="https://www.doordash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-200 border-2 border-stone-200 hover:border-red-500 group"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShoppingBag size={40} className="text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 text-center mb-2">
                DoorDash
              </h3>
              <p className="text-stone-600 text-center mb-4">
                Convenient delivery via DoorDash
              </p>
              <div className="text-center">
                <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
                  Order Now →
                </span>
              </div>
            </a>

            <a
              href="https://www.grubhub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-200 border-2 border-stone-200 hover:border-orange-500 group"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Bike size={40} className="text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 text-center mb-2">
                Grubhub
              </h3>
              <p className="text-stone-600 text-center mb-4">
                Order for delivery with Grubhub
              </p>
              <div className="text-center">
                <span className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-lg font-semibold">
                  Order Now →
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-900 text-center mb-12">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-4 font-bold text-2xl">
                1
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Choose Your Platform
              </h3>
              <p className="text-stone-600">
                Select Toast for pickup (no fees!) or a delivery service
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-4 font-bold text-2xl">
                2
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Build Your Order
              </h3>
              <p className="text-stone-600">
                Browse our menu and add your favorite Cantonese BBQ dishes
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-4 font-bold text-2xl">
                3
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Enjoy Fresh BBQ
              </h3>
              <p className="text-stone-600">
                Pick up or wait for delivery — everything is made fresh to order
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <Clock size={32} className="text-red-800" />
              <h2 className="text-2xl font-bold text-stone-900">
                Operating Hours
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between border-b border-stone-200 pb-3">
                <span className="font-semibold text-stone-700">Monday - Thursday</span>
                <span className="text-stone-900">11:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-3">
                <span className="font-semibold text-stone-700">Friday - Saturday</span>
                <span className="text-stone-900">11:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-3">
                <span className="font-semibold text-stone-700">Sunday</span>
                <span className="text-stone-900">11:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-3">
                <span className="font-semibold text-stone-700">Last Order</span>
                <span className="text-stone-900">30 min before close</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-stone-900 via-red-950 to-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Questions About Your Order?
          </h2>
          <p className="text-xl text-stone-200 mb-8">
            Call us directly and we'll be happy to help!
          </p>
          <a
            href="tel:415-963-1222"
            className="inline-flex items-center space-x-3 bg-amber-500 text-red-900 px-10 py-4 rounded-lg font-bold text-xl hover:bg-amber-400 transition-all duration-200 shadow-lg"
          >
            <span>(415) 963-1222</span>
          </a>
        </div>
      </section>
    </div>
  );
}
