import SectionTitle from "./Common/SectionTitle";

const checkIcon = (
  <svg width="16" height="13" viewBox="0 0 16 13" className="fill-current">
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

const List = ({ text }) => (
  <p className="mb-5 flex items-center text-lg font-medium text-body-color">
    <span className="mr-4 flex h-[30px] w-[30px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
      {checkIcon}
    </span>
    {text}
  </p>
);

export default function AboutSection() {
  return (
    <>
      <section id="about" className="pt-16 md:pt-16 lg:pt-16 max-w-6xl mx-auto">
        <div className="container">
          <div className="border-b border-body-color/[.15] pb-16 md:pb-16 lg:pb-16">
            <div className="-mx-4 flex flex-wrap items-center">
              <div className="w-full px-4 lg:w-1/2">
                <SectionTitle
                  title="The High standard Trusted & Professional Service"
                  paragraph="Customer satisfaction is the foundation of repeat business. We are committed to delivering the best customer service possible."
                  mb="44px"
                />

                <div
                  className="wow fadeInUp mb-12 max-w-[570px] lg:mb-0"
                  data-wow-delay=".15s"
                >
                  <div className="mx-[-12px] flex flex-wrap">
                    <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                      <List text="Toll-free Number" />
                      <List text="International Toll-free Number" />
                      <List text="Voip Telephony" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full px-4 lg:w-1/2">
                <div
                  className="wow fadeInUp relative mx-auto w-full h-[400px] max-w-[800px] lg:mr-0"
                  data-wow-delay=".2s"
                >
                  <img
                    src="/src/assets/images/about/about-image.jpg"
                    alt="about image"
                    className="absolute inset-0 w-full h-full object-cover drop-shadow-three"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-16 lg:py-16 max-w-6xl mx-auto">
        <div className="container">
          {/* Row 1: Image left, text right */}
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4 lg:w-1/2">
              <div
                className="wow fadeInUp relative mx-auto mb-12 w-full h-[400px] max-w-[800px] text-center lg:m-0"
                data-wow-delay=".15s"
              >
                <img
                  src="/src/assets/images/about/about-image-2.jpg"
                  alt="about image"
                  className="absolute inset-0 w-full h-full object-cover drop-shadow-three"
                />
              </div>
            </div>
            <div className="w-full px-4 lg:w-1/2">
              <div className="wow fadeInUp max-w-[470px]" data-wow-delay=".2s">
                <div className="mb-9">
                  <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                    World Wide Customer
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                    We assuring complete Customer Satisfaction achieved by working closely with our customers.
                  </p>
                </div>
                <div className="mb-9">
                  <h3 className="mb-4 text-xl font-bold text-black  sm:text-2xl lg:text-xl xl:text-2xl">
                    24/7 Support
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                    You are just one action away from getting our professional support.
                  </p>
                </div>
                <div className="mb-1">
                  <h3 className="mb-4 text-xl font-bold text-black  sm:text-2xl lg:text-xl xl:text-2xl">
                    Awesome Team
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                    The dedicated and scalable support from highly trained professionals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Text left, image right */}
          <div className="-mx-4 mt-16 flex flex-wrap items-center max-w-6xl mx-auto">
            <div className="w-full px-4 lg:w-1/2">
              <div className="wow fadeInUp max-w-[470px]" data-wow-delay=".2s">
                <div className="mb-9">
                  <h3 className="mb-4 text-xl font-bold text-black  sm:text-2xl lg:text-xl xl:text-2xl">
                    Influencer
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                    Elevate & Grow Your Business Starting Today
                  </p>
                </div>
                <div className="mb-9">
                  <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                    CloudFlare Integration
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                    Your network continue to be secure, fast, and more reliable than ever.
                  </p>
                </div>
                <div className="mb-1">
                  <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                    Marketing Plans
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                    From the script generation to marketing strategy, any level of marketing plans
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full px-4 lg:w-1/2">
              <div
                className="wow fadeInUp relative mx-auto mb-12 w-full h-[400px] max-w-[800px] text-center lg:m-0"
                data-wow-delay=".15s"
              >
                <img
                  src="/src/assets/images/about/about-image-1.jpg"
                  alt="about image"
                  className="absolute inset-0 w-full h-full object-cover drop-shadow-three"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
