import { ChefHat, Heart, UtensilsCrossed, Award } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="pt-20">
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-amber-900 to-stone-900">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/15887553/pexels-photo-15887553.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <div className="text-5xl md:text-7xl font-bold text-amber-400 mb-2 tracking-tight">
                去你鸭的
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Go Duck Yourself
              </h1>
            </div>

            <p className="text-2xl md:text-3xl text-amber-300 font-semibold mb-8">
              Authentic Cantonese BBQ — Roast Duck & More!
            </p>

            <p className="text-lg md:text-xl text-stone-200 mb-10 leading-relaxed max-w-3xl mx-auto">
              Experience the bold flavors of traditional Cantonese BBQ in San
              Francisco's Bernal Heights. Family recipes, generations of
              expertise, and a playful twist on authentic roast duck.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#order"
                className="w-full sm:w-auto bg-amber-500 text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Order Online
              </a>
              <a
                href="#menu"
                className="w-full sm:w-auto bg-white text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-stone-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                View Menu
              </a>
              <a
                href="#reservations"
                className="w-full sm:w-auto bg-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Reserve a Table
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-800 rounded-full mb-4">
                <ChefHat size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Family Legacy
              </h3>
              <p className="text-stone-600">
                Generations of Cantonese BBQ mastery passed down through the
                Cheung family
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-4">
                <UtensilsCrossed size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Authentic Recipes
              </h3>
              <p className="text-stone-600">
                Traditional Cantonese techniques creating perfectly roasted,
                flavorful dishes
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-800 rounded-full mb-4">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Made with Love
              </h3>
              <p className="text-stone-600">
                Every dish prepared fresh daily with care and passion for great
                food
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Local Favorite
              </h3>
              <p className="text-stone-600">
                Proudly serving San Francisco's Bernal Heights with bold,
                authentic flavors
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-stone-900 via-red-950 to-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-amber-400">
                Our Story
              </h2>
              <div className="space-y-4 text-stone-200 leading-relaxed">
                <p className="text-lg">
                  Go Duck Yourself is the bold evolution of the beloved{' '}
                  <span className="text-amber-400 font-semibold">
                    Hing Lung Company
                  </span>
                  , brought to life by the Cheung brothers who grew up
                  surrounded by the aromas of Cantonese BBQ.
                </p>
                <p className="text-lg">
                  With deep roots in traditional roasting techniques and a
                  playful, modern approach, we're bringing authentic flavors to
                  a new generation. No shortcuts, no compromises — just
                  perfectly roasted duck, succulent char siu, and dishes that
                  honor our family's legacy.
                </p>
                <p className="text-lg">
                  Located in the heart of Bernal Heights, we invite you to
                  experience Cantonese BBQ the way it was meant to be — bold,
                  flavorful, and unforgettable.
                </p>
              </div>
              <a
                href="#about"
                className="inline-block mt-8 bg-amber-500 text-red-900 px-8 py-3 rounded-lg font-bold hover:bg-amber-400 transition-all duration-200 shadow-lg"
              >
                Read Our Full Story
              </a>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Cantonese BBQ restaurant interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-red-800 text-white p-6 rounded-xl shadow-xl max-w-xs">
                <p className="text-2xl font-bold text-amber-400 mb-1">
                  Est. 2023
                </p>
                <p className="text-sm">
                  Continuing a family tradition of excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              Signature Dishes
            </h2>
            <p className="text-xl text-stone-600">
              Discover our most beloved Cantonese BBQ specialties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group">
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8477759/pexels-photo-8477759.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Roast Duck"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-stone-900 mb-2">
                  Cantonese Roast Duck
                </h3>
                <p className="text-stone-600 mb-4">
                  Our signature dish — crispy skin, tender meat, deboned for
                  your convenience. No Peking Duck here, just authentic
                  Cantonese perfection.
                </p>
                <a
                  href="#menu"
                  className="text-red-800 font-semibold hover:text-red-600 transition-colors"
                >
                  See Full Menu →
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group">
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8477739/pexels-photo-8477739.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Char Siu BBQ Pork"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-stone-900 mb-2">
                  Char Siu BBQ Pork
                </h3>
                <p className="text-stone-600 mb-4">
                  Sweet, savory, and glazed to perfection. Our BBQ pork is
                  marinated with traditional spices and roasted until
                  caramelized.
                </p>
                <a
                  href="#menu"
                  className="text-red-800 font-semibold hover:text-red-600 transition-colors"
                >
                  See Full Menu →
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group">
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/4518844/pexels-photo-4518844.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Crispy Pork Belly"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-stone-900 mb-2">
                  Crispy Pork Belly
                </h3>
                <p className="text-stone-600 mb-4">
                  Crackling crispy skin with melt-in-your-mouth layers of tender
                  pork. A textural masterpiece you won't forget.
                </p>
                <a
                  href="#menu"
                  className="text-red-800 font-semibold hover:text-red-600 transition-colors"
                >
                  See Full Menu →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Authentic Cantonese BBQ?
          </h2>
          <p className="text-xl text-amber-200 mb-8">
            Order online for pickup or delivery, or reserve a table for dine-in
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#order"
              className="bg-amber-500 text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-all duration-200 shadow-lg"
            >
              Order Now
            </a>
            <a
              href="#reservations"
              className="bg-white text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-stone-100 transition-all duration-200 shadow-lg"
            >
              Make a Reservation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
