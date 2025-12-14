import { Flame, Info } from 'lucide-react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  spicy?: boolean;
}

interface MenuCategory {
  title: string;
  icon: string;
  items: MenuItem[];
}

export default function MenuPage() {
  const menuCategories: MenuCategory[] = [
    {
      title: 'Roast Duck',
      icon: '🦆',
      items: [
        {
          name: 'Half Roast Duck',
          description:
            'Authentic Cantonese-style roast duck with crispy skin and tender, deboned meat. Skin attached to meat, not Peking style.',
          price: '$32',
        },
        {
          name: 'Whole Roast Duck',
          description:
            'Complete duck roasted to golden perfection. Crispy skin, juicy meat, deboned for convenience. Serves 3-4.',
          price: '$58',
        },
        {
          name: 'Duck Rice Plate',
          description:
            'Sliced roast duck over steamed rice with vegetables and our signature sauce.',
          price: '$16',
        },
        {
          name: 'Duck Noodle Soup',
          description:
            'House-made egg noodles in rich duck broth with tender duck meat and bok choy.',
          price: '$17',
        },
      ],
    },
    {
      title: 'Char Siu BBQ Pork',
      icon: '🥓',
      items: [
        {
          name: 'Char Siu Platter (Large)',
          description:
            'Our signature BBQ pork, sweet and savory with caramelized edges. Marinated with traditional spices and honey glaze.',
          price: '$28',
        },
        {
          name: 'Char Siu Platter (Small)',
          description:
            'Perfect portion of our famous BBQ pork for one or two people.',
          price: '$16',
        },
        {
          name: 'Char Siu Rice Plate',
          description:
            'Sliced BBQ pork over steamed rice with seasonal vegetables.',
          price: '$15',
        },
        {
          name: 'Char Siu Bao (3 pieces)',
          description:
            'Fluffy steamed buns filled with sweet and savory BBQ pork.',
          price: '$12',
        },
      ],
    },
    {
      title: 'Crispy Pork Belly',
      icon: '🥩',
      items: [
        {
          name: 'Crispy Pork Belly Platter',
          description:
            'Crackling crispy skin over layers of tender, melt-in-your-mouth pork. A textural masterpiece.',
          price: '$26',
        },
        {
          name: 'Pork Belly Rice Plate',
          description:
            'Sliced crispy pork belly over rice with pickled vegetables and chili oil.',
          price: '$16',
        },
        {
          name: 'Three Treasure Rice',
          description:
            'Roast duck, char siu, and crispy pork belly over rice. The ultimate BBQ combo.',
          price: '$18',
        },
      ],
    },
    {
      title: 'Noodles & Bao',
      icon: '🍜',
      items: [
        {
          name: 'Wonton Noodle Soup',
          description:
            'House-made wontons filled with pork and shrimp in clear broth with egg noodles.',
          price: '$14',
        },
        {
          name: 'BBQ Pork Chow Mein',
          description:
            'Crispy pan-fried noodles with char siu, vegetables, and savory sauce.',
          price: '$15',
        },
        {
          name: 'Dan Dan Noodles',
          description:
            'Spicy Sichuan-style noodles with minced pork, peanuts, and chili oil.',
          price: '$14',
          spicy: true,
        },
        {
          name: 'Pork Belly Bao (3 pieces)',
          description:
            'Soft steamed buns with crispy pork belly, pickled vegetables, and hoisin.',
          price: '$13',
        },
      ],
    },
    {
      title: 'Stir-Fried Greens & Sides',
      icon: '🥬',
      items: [
        {
          name: 'Gai Lan (Chinese Broccoli)',
          description:
            'Tender Chinese broccoli stir-fried with garlic and oyster sauce.',
          price: '$12',
        },
        {
          name: 'Bok Choy with Garlic',
          description: 'Fresh baby bok choy wok-tossed with crispy garlic.',
          price: '$11',
        },
        {
          name: 'Mapo Tofu',
          description:
            'Silky tofu in spicy Sichuan sauce with ground pork and fermented beans.',
          price: '$13',
          spicy: true,
        },
        {
          name: 'Steamed Rice',
          description: 'Perfectly steamed jasmine rice.',
          price: '$3',
        },
      ],
    },
    {
      title: 'Drinks',
      icon: '🥤',
      items: [
        {
          name: 'Hong Kong Milk Tea',
          description: 'Rich, smooth black tea with evaporated milk. Hot or iced.',
          price: '$5',
        },
        {
          name: 'Chrysanthemum Tea',
          description: 'Refreshing floral tea, lightly sweetened. Served cold.',
          price: '$4',
        },
        {
          name: 'Soy Milk',
          description: 'Fresh house-made soy milk, sweetened or unsweetened.',
          price: '$4',
        },
        {
          name: 'Canned Sodas',
          description: 'Coke, Sprite, or Asian specialty drinks.',
          price: '$3',
        },
      ],
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative py-20 bg-gradient-to-br from-red-900 via-amber-900 to-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-amber-400">
              Our Menu
            </h1>
            <p className="text-xl md:text-2xl text-stone-200">
              Authentic Cantonese BBQ prepared fresh daily with traditional
              recipes and premium ingredients
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-amber-50 border-b-4 border-red-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-red-800">
            <div className="flex items-start space-x-4">
              <Info className="text-red-800 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">
                  Important Note About Our Roast Duck
                </h3>
                <p className="text-stone-700 leading-relaxed">
                  We serve <span className="font-bold">authentic Cantonese-style roast duck</span>,
                  not Peking Duck. Our duck features crispy, flavorful skin
                  attached to tender, deboned meat — a hallmark of traditional
                  Cantonese BBQ preparation. This is the real deal, prepared the
                  way it's been done for generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {menuCategories.map((category, index) => (
            <div
              key={category.title}
              className={`mb-16 ${index !== 0 ? 'pt-16 border-t-2 border-stone-200' : ''}`}
            >
              <div className="flex items-center space-x-4 mb-8">
                <span className="text-5xl">{category.icon}</span>
                <h2 className="text-4xl font-bold text-stone-900">
                  {category.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="bg-stone-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200 border border-stone-200"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-stone-900 flex items-center">
                        {item.name}
                        {item.spicy && (
                          <Flame
                            size={18}
                            className="text-red-600 ml-2"
                            fill="currentColor"
                          />
                        )}
                      </h3>
                      <span className="text-2xl font-bold text-red-800 ml-4">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-stone-900 via-red-950 to-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-amber-200 mb-8">
            Order online for pickup or delivery, or dine in with us!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#order"
              className="bg-amber-500 text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-all duration-200 shadow-lg"
            >
              Order Online
            </a>
            <a
              href="#reservations"
              className="bg-white text-red-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-stone-100 transition-all duration-200 shadow-lg"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
