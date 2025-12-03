import React from "react";

const TollFreeNumber = () => {
  return (
    <div className="container mx-auto mt-16 px-4 py-16 text-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="bg-white p-10 rounded-3xl shadow-lg mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Professional Toll-Free Numbers
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Get a professional toll-free number for your business with our
                comprehensive service package.
              </p>
              <a
                href="/contact"
                className="inline-block bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition"
              >
                Get Started
              </a>
            </div>
            <div className="relative w-full" style={{ height: "200px" }}>
              <img
                src="../src/assets/images/about/about-image.jpg"
                alt="Toll Free Number"
                className="object-cover rounded-xl w-full h-full"
              />
            </div>
          </div>
        </section>

        {/* Evolution Section */}
        <section className="bg-white p-10 rounded-3xl shadow-lg mb-16">
          <h2 className="text-3xl font-bold mb-6">
            The Evolution of Toll Free Numbers: Free, Easy, and Global Calling
          </h2>
          <p className="text-gray-700 mb-4">
            A Toll-Free Number, often referred to as a free number, lets callers
            make calls without any charge. These numbers are recognized by a
            special prefix that works like an area code, and they give you
            access to specific services. Keep in mind that the services
            available might differ from country to country. The key difference
            from regular phone numbers is that making calls to Toll-Free Numbers
            from a landline won't cost the caller anything.
          </p>
          <p className="text-gray-700 mb-4">
            In the old days, when you wanted to make a collect call, even if it
            was a long-distance call, you needed a telephone operator to help
            you out, and the person you were calling had to pay for the call.
            This used to take a lot of time for both the callers and the
            operators, especially when big companies and government agencies
            used Toll-Free 800 Numbers. But as the telephone industry moved from
            using old mechanical switches to modern computerized networks, the
            companies providing Toll-Free Numbers adjusted their services to
            offer even better options.
          </p>
          <p className="text-primary font-semibold mb-6 hover:underline cursor-pointer">
            Read More
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Manual Toll-Free Systems - Knot Networks LLC
              </h3>
              <p className="text-gray-700 ">
                Back in the day, when not everyone had dial phones, they came up
                with Manual Toll-Free Systems. These systems needed operators to
                help out with setting up Toll-Free Numbers for businesses in the
                USA. The Zenith Number Service showed up first in the 1950s in
                the United States and Canada...
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Initial Direct Dial Systems - Knot Networks LLC
              </h3>
              <p className="text-gray-700">
                Back in the late 1960s, AT&T came up with an automated Toll-Free
                Service in the United States. This was meant to replace the old
                way of needing an operator for collect calls and those manual
                Toll-Free Systems...
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Vanity Numbers - Knot Networks LLC
              </h3>
              <p className="text-gray-700">
                A Vanity Phone Number, also known as a custom Toll-Free Number
                or mnemonic, is a special Phone Number that spells out a word or
                has a pattern that's easy to recognize. These numbers are like
                gold in the world of business advertising...
              </p>
            </div>
          </div>
        </section>

        {/* Global Implementation Section */}
        <section className="bg-white p-10 rounded-3xl shadow-lg mb-16">
          <h2 className="text-3xl font-bold mb-6">Global Implementation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">United States</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Prefixes: 800, 888, 877, 866, 855, 844, 833</li>
                <li>Managed by SMS/800 database</li>
                <li>Full portability between providers</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">International</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Canada: Uses US SMS/800 database</li>
                <li>Australia: 1800 prefix</li>
                <li>UK: 0800 and 0808 prefixes</li>
                <li>Japan: 0120 and 0800 prefixes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Features and Benefits */}
        <section className="bg-white p-10 rounded-3xl shadow-lg mb-16">
          <h2 className="text-3xl font-bold mb-6">Features & Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">Features</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>24/7 Customer Support</li>
                <li>Advanced Call Routing</li>
                <li>Call Analytics</li>
                <li>Voicemail to Email</li>
                <li>Custom Greetings</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">Benefits</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Professional Business Image</li>
                <li>Nationwide Coverage</li>
                <li>Cost-Effective Solutions</li>
                <li>Scalable Services</li>
                <li>Easy Management</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-primary text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to Get Your Toll-Free Number?
          </h2>
          <p className="text-lg mb-6">
            Start building your professional image today with our comprehensive
            toll-free number services.
          </p>
          <a
            href="/contact"
            className="bg-white text-primary font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Contact Us Now
          </a>
        </section>
      </div>
    </div>
  );
};

export default TollFreeNumber;
