import Breadcrumb from "../components/Common/Breadcrumb";

export default function About() {
  return (
    <>
      <Breadcrumb
        pageName="About Knot Networks LLC"
        description="Leading American Telecommunication Service Provider"
      />

      {/* About Company Section */}
      <section className="py-16 md:py-20 lg:py-16 max-w-6xl mx-auto">
        <div className="container">
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-2">
            <div className="animate_left">
              <div className="mb-8 inline-flex items-center rounded-lg bg-primary/10 px-4 py-2">
                <span className="text-base font-medium text-slate-700">
                  About Our Company
                </span>
              </div>
              <h2 className="mb-6 text-3xl font-bold text-black xl:text-sectiontitle2">
                Leading Telecommunication Service Provider
              </h2>
              <p className="mb-6 text-base font-medium text-body-color">
                Welcome to Knot Networks LLC, a leading American
                Telecommunication Service Provider that specializes in providing
                Toll-Free Numbers to businesses of all sizes. We started back in
                2015 and have become a trusted name for top-notch
                telecommunication services, serving clients with excellence.
              </p>
              <p className="mb-6 text-base font-medium text-body-color">
                We take a lot of pride in offering Toll-Free Numbers that are
                easy to remember. These numbers help businesses create a
                professional image, step up their customer service, and expand
                their reach. Our services are designed to keep up with the
                fast-changing world of telecommunications, focusing on values
                like honesty, innovation, and making sure our customers are
                happy.
              </p>
              <p className="mb-6 text-base font-medium text-body-color">
                We're based in the US, with our headquarters in Delaware. But we
                also work with businesses in Canada, Australia, the United
                Kingdom, and Japan. We believe in giving our clients the best
                solutions and support, no matter where they are.
              </p>
              <p className="mb-6 text-base font-medium text-body-color">
                If you're looking for a reliable and experienced Toll-Free
                Number Provider, you're in the right place. We'd be thrilled to
                work with you and help you achieve your goals. If you have any
                questions or want to know more about what we do, just get in
                touch.
              </p>
              <p className="text-base font-medium text-body-color">
                At Knot Networks LLC, we get that every business is unique.
                That's why we offer personalized services that fit exactly what
                our clients need. We take the time to understand each business's
                goals, challenges, and what they're about. Then, we work closely
                together to create custom solutions that actually make a
                difference. Thanks for thinking about Knot Networks LLC as your
                go-to telecommunications provider.
              </p>
            </div>
            <div className="animate_right relative mx-auto max-w-[500px]">
              <img
                src="/src/assets/images/about/about-image.jpg"
                alt="Knot Networks LLC"
                className="mx-auto max-w-full rounded-lg shadow-three lg:mr-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-16 lg:py-16 bg-gray-50">
        <div className="container">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center rounded-lg bg-primary/10 px-4 py-2">
              <span className="text-base font-medium text-slate-700">
                Why Choose Us?
              </span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-black xl:text-sectiontitle2">
              Our Key Differentiators
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            <div className="wow fadeInUp" data-wow-delay=".15s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Reliable and Feature Rich
                </h3>
                <p className="text-base font-medium text-body-color">
                  Knot Networks is the business communication solution of choice
                  by customers globally, delivering a reliable, feature-filled,
                  easy-to-use solution.
                </p>
              </div>
            </div>
            <div className="wow fadeInUp" data-wow-delay=".2s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700 "
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Premium, U.S. Based Support 24/7
                </h3>
                <p className="text-base font-medium text-body-color">
                  All customers receive FREE, premium, U.S.-based customer
                  support available 24/7 to ensure your business stays
                  connected.
                </p>
              </div>
            </div>
            <div className="wow fadeInUp" data-wow-delay=".25s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700 "
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Global Presence
                </h3>
                <p className="text-base font-medium text-body-color">
                  Serving Businesses In USA, Canada, Australia, United Kingdom,
                  Japan. With an outstanding track record in telecom fueled by
                  growth and innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trustworthy Section */}
      <section className="py-10 md:py-10 lg:py-10 bg-gray-50 ">
        <div className="container max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center rounded-lg bg-primary/10 px-4 py-2">
              <span className="text-base font-medium text-slate-700 ">
                TRUSTWORTHY
              </span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-black xl:text-sectiontitle2">
              Our Core Services
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
            <div className="wow fadeInUp" data-wow-delay=".15s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Voice & Connectivity
                </h3>
                <p className="text-base font-medium text-body-color">
                  Deliver robust voice and connectivity solutions.
                </p>
              </div>
            </div>
            <div className="wow fadeInUp" data-wow-delay=".2s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Cloud Services
                </h3>
                <p className="text-base font-medium text-body-color">
                  Move to cloud-based communications and services.
                </p>
              </div>
            </div>
            <div className="wow fadeInUp" data-wow-delay=".25s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four ">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Backup & Recovery
                </h3>
                <p className="text-base font-medium text-body-color">
                  Provide cloud data backup and disaster recovery solutions.
                </p>
              </div>
            </div>
            <div className="wow fadeInUp" data-wow-delay=".3s">
              <div className="group relative rounded-lg bg-white p-8 shadow-three transition-all duration-300 hover:shadow-four">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="mb-4 text-xl font-bold text-black">
                  Security
                </h3>
                <p className="text-base font-medium text-body-color">
                  Tighten your security posture with managed security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
