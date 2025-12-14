import { MapPin, Phone, Mail, Clock, Instagram, Globe } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="relative py-20 bg-gradient-to-br from-red-900 via-amber-900 to-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-amber-400">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-stone-200">
              We'd love to hear from you! Visit us, call us, or connect with us
              online
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-4xl font-bold text-stone-900 mb-8">
                Get In Touch
              </h2>

              <div className="space-y-6">
                <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-red-800">
                  <div className="flex items-start space-x-4">
                    <MapPin size={28} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-stone-900 mb-2">
                        Visit Us
                      </h3>
                      <p className="text-stone-700 text-lg leading-relaxed">
                        439 Cortland Ave
                        <br />
                        San Francisco, CA 94110
                        <br />
                        United States
                      </p>
                      <a
                        href="https://maps.google.com/?q=439+Cortland+Ave,+San+Francisco,+CA+94110"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-3 text-red-800 font-semibold hover:text-red-600 transition-colors"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-amber-500">
                  <div className="flex items-start space-x-4">
                    <Phone size={28} className="text-amber-700 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-stone-900 mb-2">
                        Call or Text
                      </h3>
                      <a
                        href="tel:415-963-1222"
                        className="text-stone-900 text-2xl font-bold hover:text-red-800 transition-colors"
                      >
                        (415) 963-1222
                      </a>
                      <p className="text-stone-600 mt-2">
                        For reservations, orders, or general inquiries
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-red-800">
                  <div className="flex items-start space-x-4">
                    <Mail size={28} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-stone-900 mb-2">
                        Email Us
                      </h3>
                      <a
                        href="mailto:goduckyourself439@gmail.com"
                        className="text-red-800 text-lg font-semibold hover:text-red-600 transition-colors break-all"
                      >
                        goduckyourself439@gmail.com
                      </a>
                      <p className="text-stone-600 mt-2">
                        We typically respond within 24 hours
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-amber-500">
                  <div className="flex items-start space-x-4">
                    <Clock size={28} className="text-amber-700 flex-shrink-0 mt-1" />
                    <div className="w-full">
                      <h3 className="text-xl font-bold text-stone-900 mb-4">
                        Operating Hours
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-semibold text-stone-700">
                            Monday - Thursday
                          </span>
                          <span className="text-stone-900">
                            11:00 AM - 8:00 PM
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-stone-700">
                            Friday - Saturday
                          </span>
                          <span className="text-stone-900">
                            11:00 AM - 9:00 PM
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-stone-700">
                            Sunday
                          </span>
                          <span className="text-stone-900">
                            11:00 AM - 8:00 PM
                          </span>
                        </div>
                      </div>
                      <p className="text-stone-600 mt-3 text-sm">
                        Last orders accepted 30 minutes before closing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-stone-900 mb-8">
                Find Us Here
              </h2>
              <div className="bg-stone-200 rounded-xl overflow-hidden shadow-xl h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3155.0446!2d-122.4165!3d37.7403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f7e3d8e0c5c5d%3A0x1234567890abcdef!2s439%20Cortland%20Ave%2C%20San%20Francisco%2C%20CA%2094110!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Go Duck Yourself Location"
                ></iframe>
              </div>
              <div className="mt-6 bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
                <h3 className="font-bold text-stone-900 mb-2">
                  Parking & Transportation
                </h3>
                <p className="text-stone-700 leading-relaxed">
                  Street parking available on Cortland Ave and surrounding
                  streets. We're also easily accessible via MUNI (24 Divisadero
                  line). Bike racks available nearby.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Connect With Us Online
            </h2>
            <p className="text-xl text-stone-600">
              Follow us for updates, specials, and mouth-watering BBQ photos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <a
              href="https://instagram.com/go_duck_yourself_sf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-200 transform hover:scale-105 group"
            >
              <div className="flex items-center space-x-4 mb-4">
                <Instagram size={40} className="flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold">Instagram</h3>
                  <p className="text-purple-100">@go_duck_yourself_sf</p>
                </div>
              </div>
              <p className="text-purple-100 leading-relaxed">
                See our daily specials, behind-the-scenes content, and
                customer favorites. Tag us in your food photos!
              </p>
            </a>

            <a
              href="https://www.yelp.com/biz/go-duck-yourself-san-francisco"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-200 transform hover:scale-105 group"
            >
              <div className="flex items-center space-x-4 mb-4">
                <Globe size={40} className="flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold">Yelp</h3>
                  <p className="text-red-100">Read Our Reviews</p>
                </div>
              </div>
              <p className="text-red-100 leading-relaxed">
                Check out what our customers are saying and leave your own
                review. Make reservations directly through Yelp!
              </p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-red-800">
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Do you offer delivery?
              </h3>
              <p className="text-stone-700">
                Yes! You can order delivery through Uber Eats, DoorDash, and
                Grubhub. For pickup orders with no fees, use our Toast ordering
                system.
              </p>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-amber-500">
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Do you accommodate large groups?
              </h3>
              <p className="text-stone-700">
                Absolutely! For parties of 12 or more, please call us at (415)
                963-1222 at least 24 hours in advance so we can make proper
                arrangements.
              </p>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-red-800">
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Do you have vegetarian options?
              </h3>
              <p className="text-stone-700">
                While we specialize in Cantonese BBQ meats, we offer several
                vegetarian sides including stir-fried greens, mapo tofu (can be
                made vegetarian), and vegetable noodle dishes.
              </p>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-amber-500">
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Can I order whole ducks in advance?
              </h3>
              <p className="text-stone-700">
                Yes! We recommend calling ahead for whole duck orders,
                especially during busy times or if you need multiple ducks for
                an event or gathering.
              </p>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border-l-4 border-red-800">
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Is parking available?
              </h3>
              <p className="text-stone-700">
                Yes, there is street parking available on Cortland Ave and
                nearby streets. The neighborhood is also accessible by MUNI and
                has bike racks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-stone-900 via-red-950 to-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Authentic Cantonese BBQ?
          </h2>
          <p className="text-xl text-stone-200 mb-8">
            Visit us today or place an order for pickup or delivery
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
            <a
              href="tel:415-963-1222"
              className="bg-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-200 shadow-lg border-2 border-white"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
