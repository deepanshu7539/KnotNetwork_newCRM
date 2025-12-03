import React from "react";

const Carrier = () => {
  return (
    <div className="container mx-auto mt-16 px-4 py-16 text-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <section className="bg-white p-10 rounded-3xl shadow-lg mb-16">
          <h1 className="text-4xl font-bold mb-6 text-center">
            FREE CARRIER LOOKUP
          </h1>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-4">
              Welcome to Knot Networks, a website that helps you discover the
              owner of any Telephone Number. With our cutting-edge technology,
              you can easily identify the carrier name of any Telephone Number
              you enter.
            </p>
            <p className="text-lg text-gray-700  mb-4">
              Are you tired of receiving calls from unknown numbers and
              wondering who they belong to? Do you want to find out which
              carrier operates a particular phone number? Look no further than
              Knot Networks. Our user-friendly interface allows you to quickly
              and easily input any Telephone Number, and we will provide you
              with the name of the carrier that owns that number.
            </p>
            <p className="text-lg text-gray-700  mb-4">
              Our database is regularly updated to ensure that you receive the
              most accurate information available. At Knot Networks, we
              understand the importance of privacy and security. That's why we
              adhere to strict privacy policies and use the latest encryption
              technology to protect your information.
            </p>
            <p className="text-lg text-gray-700 ">
              So whether you're trying to identify a telemarketer or simply want
              to know which carrier operates a particular number, Knot Networks
              has you covered. Try our service today and experience the
              convenience of easily identifying the owner of any telephone
              number.
            </p>
          </div>
        </section>

        {/* Hero Section */}
        <section className="bg-white  p-10 rounded-3xl shadow-lg mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Carrier Lookup</h2>
              <p className="text-lg text-gray-700 mb-6">
                Find detailed information about any phone number's carrier,
                location, and service provider instantly.
              </p>
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Enter phone number (e.g., +1 234 567 8900)"
                  className="px-4 py-3 rounded-xl border border-gray-300  focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="bg-slate-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition">
                  Search
                </button>
              </div>
            </div>
            <div className="relative w-full h-[300px]">
              <img
                src="/src/assets/images/about/about-image.jpg"
                alt="Carrier Lookup"
                className="object-cover rounded-xl w-full h-full"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white  p-10 rounded-3xl shadow-lg mb-16">
          <h2 className="text-3xl font-bold mb-8">What You Can Find</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">
                Carrier Information
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Service Provider Details</li>
                <li>Network Type</li>
                <li>Coverage Area</li>
                <li>Service Status</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">Location Data</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Country of Origin</li>
                <li>State/Region</li>
                <li>City Information</li>
                <li>Time Zone</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">Additional Details</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Number Type</li>
                <li>Porting Status</li>
                <li>Line Type</li>
                <li>Last Update</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-white p-10 rounded-3xl shadow-lg mb-16">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                title: "Enter Number",
                text: "Input the phone number you want to look up",
              },
              {
                step: 2,
                title: "Search",
                text: "Click search to process your request",
              },
              {
                step: 3,
                title: "Analyze",
                text: "Our system processes the data",
              },
              {
                step: 4,
                title: "Results",
                text: "Get detailed carrier information",
              },
            ].map(({ step, title, text }) => (
              <div className="text-center" key={step}>
                <div className="bg-slate-700 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  {step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-700">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-slate-700 text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-semibold mb-4">
            Need More Information?
          </h2>
          <p className="text-lg mb-6">
            Contact our support team for detailed carrier lookup services
          </p>
          <a
            href="/contact"
            className="bg-white text-slate-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition inline-block"
          >
            Contact Support
          </a>
        </section>
      </div>
    </div>
  );
};

export default Carrier;
