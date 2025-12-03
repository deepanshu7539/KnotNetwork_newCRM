import React from "react";

const TollFreeProvider = () => {
  return (
    <div className="container mx-auto mt-16 px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10">
          How to Become a Toll-Free Service Provider in USA
        </h1>

        {/* Hero Image */}
        <div className="mb-12">
          <img
            src="../src/assets/images/about/about-image.jpg"
            alt="Toll Free Services"
            className="rounded-lg shadow object-cover w-full max-h-[300px]"
          />
        </div>

        {/* Intro Paragraph */}
        <div className="bg-white p-8 rounded-xl shadow-md mb-10 text-gray-800">
          <p className="text-lg leading-7 mb-4">
            To become a Toll-Free Service Provider in the USA, you must complete
            a series of steps and meet specific regulatory and operational
            requirements. This guide outlines a comprehensive approach to
            launching your business in this field.
          </p>
        </div>

        {/* Section 1 */}
        <div className="mb-12 space-y-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">
                1. Research & Industry Knowledge
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>
                  Understand Toll-Free Number functionality and market usage.
                </li>
                <li>
                  Analyze industry trends, competitors, and customer behavior.
                </li>
                <li>Learn about FCC and NANP guidelines and policies.</li>
              </ul>
            </div>
            <img
              src="../src/assets/images/about/about-image.jpg"
              alt="Industry Research"
              className="rounded-lg shadow object-cover w-full max-h-[300px]"
            />
          </div>

          {/* Section 2 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <img
              src="../src/assets/images/about/about-image.jpg"
              alt="Business Plan"
              className="rounded-lg shadow object-cover w-full max-h-[300px]"
            />
            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">
                2. Business Plan & Market Strategy
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Draft a comprehensive business plan.</li>
                <li>Define pricing, marketing, and growth strategies.</li>
                <li>Include financial projections and investment needs.</li>
              </ul>
            </div>
          </div>

          {/* Section 3 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary">
                3. Register and License Your Business
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Register your legal entity and brand name.</li>
                <li>Apply for necessary telecom licenses.</li>
                <li>Ensure FCC compliance documentation is filed.</li>
              </ul>
            </div>
            <img
              src="../src/assets/images/about/about-image.jpg"
              alt="License and Registration"
              className="rounded-lg shadow object-cover w-full max-h-[300px]"
            />
          </div>
        </div>

        {/* Section 4 */}
        <div className="bg-gray-100 p-8 rounded-xl shadow space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-primary">
            4. Partnering and Application Process
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Partner with a U.S. telecom provider or carrier.</li>
            <li>Submit your application to Knot Networks.</li>
            <li>Schedule compliance meetings and technical audits.</li>
            <li>Complete the Network SLA agreement process.</li>
            <li>Once approved by Knot Networks, you’re ready to go live!</li>
          </ul>
        </div>

        {/* Section 5 */}
        <div className="bg-white p-8 rounded-xl shadow space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-primary">
            How Do Toll-Free Numbers Work?
          </h2>
          <p className="text-gray-700">
            Toll-Free numbers allow customers to reach your business without
            paying for the call. The charges are instead handled by your
            company. These numbers are regulated by the Federal Communications
            Commission (FCC) and can be dialed from countries under the North
            American Numbering Plan (NANP), which includes the U.S., Canada, and
            over a dozen other regions.
          </p>
          <img
            src="../src/assets/images/about/about-image.jpg"
            alt="Toll-Free Number Map"
            className="rounded-lg shadow object-cover w-full max-h-[300px]"
          />
        </div>

        {/* CTA */}
        <div className="text-center my-12">
          <a
            href="/contact"
            className="bg-primary text-white px-8 py-4 text-lg rounded-full hover:bg-opacity-90 transition duration-300"
          >
            Start Application Process
          </a>
        </div>
      </div>
    </div>
  );
};

export default TollFreeProvider;
