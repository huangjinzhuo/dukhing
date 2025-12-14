import { useState } from 'react';
import { Calendar, Users, Phone, MessageSquare, Clock, CheckCircle } from 'lucide-react';

export default function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: '',
      });
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      <section className="relative py-20 bg-gradient-to-br from-red-900 via-amber-900 to-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-amber-400">
              Reservations
            </h1>
            <p className="text-xl md:text-2xl text-stone-200">
              Reserve your table and experience authentic Cantonese BBQ in our
              welcoming Bernal Heights location
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-stone-900 mb-6">
                Make a Reservation
              </h2>

              {isSubmitted ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
                  <CheckCircle size={64} className="text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-green-800 mb-2">
                    Reservation Request Received!
                  </h3>
                  <p className="text-green-700 text-lg">
                    Thank you for your reservation request. We'll call you at{' '}
                    <span className="font-semibold">{formData.phone}</span> to
                    confirm your booking.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-stone-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-stone-700 mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors"
                        placeholder="(415) 555-0123"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-sm font-semibold text-stone-700 mb-2"
                      >
                        Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="time"
                        className="block text-sm font-semibold text-stone-700 mb-2"
                      >
                        Time *
                      </label>
                      <select
                        id="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors"
                      >
                        <option value="">Select time</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="12:30">12:30 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="13:30">1:30 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="14:30">2:30 PM</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="18:30">6:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-sm font-semibold text-stone-700 mb-2"
                      >
                        Party Size *
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        required
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors"
                      >
                        {[...Array(12)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                        <option value="12+">12+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="specialRequests"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Special Requests or Dietary Restrictions
                    </label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      rows={4}
                      value={formData.specialRequests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg focus:border-red-800 focus:outline-none transition-colors resize-none"
                      placeholder="Let us know if you have any special requests..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Request Reservation
                  </button>

                  <p className="text-sm text-stone-600 text-center">
                    * Required fields. We'll call to confirm your reservation.
                  </p>
                </form>
              )}
            </div>

            <div className="space-y-8">
              <div className="bg-amber-50 rounded-xl p-8 border-2 border-amber-200">
                <h3 className="text-2xl font-bold text-stone-900 mb-6">
                  Reservation Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <Phone size={24} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">
                        Call Us Directly
                      </h4>
                      <p className="text-stone-700 mb-2">
                        Prefer to speak with us? Call for immediate reservation
                        confirmation.
                      </p>
                      <a
                        href="tel:415-963-1222"
                        className="text-red-800 font-bold text-lg hover:text-red-600"
                      >
                        (415) 963-1222
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <MessageSquare size={24} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">
                        Text Reservations
                      </h4>
                      <p className="text-stone-700">
                        You can also text us your reservation request at the same
                        number.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock size={24} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">
                        Operating Hours
                      </h4>
                      <p className="text-stone-700">
                        Mon-Thu: 11:00 AM - 8:00 PM
                        <br />
                        Fri-Sat: 11:00 AM - 9:00 PM
                        <br />
                        Sunday: 11:00 AM - 8:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Users size={24} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">
                        Large Parties
                      </h4>
                      <p className="text-stone-700">
                        For parties of 12 or more, please call us directly to
                        discuss arrangements and ensure we can accommodate your
                        group comfortably.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Calendar size={24} className="text-red-800 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">
                        Advance Booking
                      </h4>
                      <p className="text-stone-700">
                        We recommend booking at least 24 hours in advance,
                        especially for weekends and dinner service.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-900 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">Book on Yelp</h3>
                <p className="text-stone-200 mb-6">
                  You can also make reservations through our Yelp profile for
                  instant confirmation.
                </p>
                <a
                  href="https://www.yelp.com/biz/go-duck-yourself-san-francisco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-amber-500 text-red-900 px-6 py-3 rounded-lg font-bold hover:bg-amber-400 transition-colors"
                >
                  Reserve on Yelp
                </a>
              </div>

              <div className="bg-stone-100 rounded-xl p-6">
                <h4 className="font-semibold text-stone-900 mb-3">
                  Cancellation Policy
                </h4>
                <p className="text-stone-700 text-sm leading-relaxed">
                  If you need to cancel or modify your reservation, please
                  contact us at least 2 hours in advance. We appreciate your
                  consideration as it allows us to serve other guests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Walk-Ins Welcome!
          </h2>
          <p className="text-xl text-stone-300 mb-4">
            While we recommend reservations for the best experience, we always
            try to accommodate walk-in guests when possible.
          </p>
          <p className="text-lg text-amber-400">
            Stop by anytime during operating hours — we'd love to serve you!
          </p>
        </div>
      </section>
    </div>
  );
}
