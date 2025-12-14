import { Users, Award, Heart, Flame } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="relative py-20 bg-gradient-to-br from-red-900 via-amber-900 to-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-amber-400">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-stone-200">
              From Hing Lung Company to Go Duck Yourself — A Family Legacy of
              Authentic Cantonese BBQ
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/2313037/pexels-photo-2313037.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Traditional Cantonese BBQ kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-stone-900 mb-6">
                The Beginning of a Legacy
              </h2>
              <div className="space-y-4 text-lg text-stone-700 leading-relaxed">
                <p>
                  Go Duck Yourself was born from the rich heritage of{' '}
                  <span className="font-bold text-red-800">
                    Hing Lung Company
                  </span>
                  , a beloved institution in San Francisco's Cantonese community
                  for decades. The Cheung family dedicated their lives to
                  perfecting the art of traditional BBQ roasting.
                </p>
                <p>
                  Growing up in the warmth of their family's kitchen, the Cheung
                  brothers learned the intricate techniques passed down through
                  generations — the precise timing for roasting duck to achieve
                  that perfect crispy skin, the secret marinades for char siu,
                  and the careful balance of sweet and savory that defines
                  authentic Cantonese BBQ.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-stone-900 mb-6">
                A Bold New Chapter
              </h2>
              <div className="space-y-4 text-lg text-stone-700 leading-relaxed">
                <p>
                  While honoring their family's traditional methods, the Cheung
                  brothers wanted to bring a fresh, playful energy to the table.
                  Thus, <span className="font-bold text-red-800">
                    Go Duck Yourself
                  </span> was born — a name that reflects their bold personality and
                  unwavering confidence in their craft.
                </p>
                <p>
                  The restaurant represents more than just great food. It's a
                  celebration of heritage, family bonds, and the courage to do
                  things differently while staying true to what matters most:
                  authentic flavors and quality ingredients.
                </p>
                <p>
                  Located in San Francisco's vibrant Bernal Heights neighborhood,
                  Go Duck Yourself has become a destination for those seeking
                  real Cantonese BBQ — no fusion, no shortcuts, just the
                  real deal.
                </p>
              </div>
            </div>

            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Modern restaurant interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-stone-900 mb-12">
            What Sets Us Apart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-800 rounded-full mb-6">
                <Flame size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                Traditional Methods
              </h3>
              <p className="text-stone-600 leading-relaxed">
                We use time-honored Cantonese roasting techniques passed down
                through generations. Every duck is roasted with precision and
                care.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                Family Owned
              </h3>
              <p className="text-stone-600 leading-relaxed">
                The Cheung brothers personally oversee every aspect of the
                restaurant, ensuring the highest quality and authenticity in
                every dish.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-800 rounded-full mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                No Compromises
              </h3>
              <p className="text-stone-600 leading-relaxed">
                We never cut corners. Premium ingredients, traditional recipes,
                and authentic preparation methods — no exceptions, no shortcuts.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-800 rounded-full mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                Community First
              </h3>
              <p className="text-stone-600 leading-relaxed">
                We're proud to serve the Bernal Heights community and share our
                family's passion for authentic Cantonese cuisine with our
                neighbors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-stone-900 via-red-950 to-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-amber-400">
              The Hing Lung Legacy
            </h2>
            <p className="text-xl text-stone-300 max-w-3xl mx-auto">
              Our roots run deep in San Francisco's Cantonese community
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12">
            <div className="space-y-6 text-lg text-stone-200 leading-relaxed">
              <p>
                <span className="font-bold text-amber-400">
                  Hing Lung Company
                </span>{' '}
                was more than just a restaurant — it was a gathering place where
                families celebrated milestones, where the smell of roasting duck
                filled the air, and where traditional Cantonese flavors were
                preserved with care and respect.
              </p>
              <p>
                The Cheung family built their reputation on consistency,
                quality, and an unwavering commitment to authenticity. Every
                dish that left their kitchen carried the weight of generations
                of expertise.
              </p>
              <p>
                When the brothers decided to open Go Duck Yourself, they knew
                they had big shoes to fill. But they also knew they had
                something special — a deep understanding of their craft, a bold
                vision for the future, and the recipes and techniques that made
                Hing Lung Company legendary.
              </p>
              <p className="text-amber-300 font-semibold text-xl">
                Today, that legacy lives on in every perfectly roasted duck,
                every tender slice of char siu, and every satisfied customer who
                walks through our doors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-stone-900 mb-6">
            Experience Our Story Through Food
          </h2>
          <p className="text-xl text-stone-700 mb-10">
            Every dish tells the story of our family's dedication to authentic
            Cantonese BBQ. Come taste the difference that generations of
            expertise make.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="bg-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-200 shadow-lg"
            >
              View Our Menu
            </a>
            <a
              href="#order"
              className="bg-amber-500 text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-all duration-200 shadow-lg"
            >
              Order Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
