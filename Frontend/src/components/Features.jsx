import Breadcrumb from "./Common/Breadcrumb";
import featuresData from "../data/featuresData";

const FeaturesPage = () => {
  return (
    <>
      {/* <Breadcrumb
        pageName="PBX Features"
        description="Advanced telecommunication features for your business"
      /> */}

      <section
        id="features"
        className="py-16 md:py-16 lg:py-16 max-w-6xl mx-auto"
      >
        <div className="container">
          <div className="text-center mb-20">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-400 to-gray-800 bg-clip-text text-transparent">
              PBX FEATURES
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Working with a team is easier when you have the right tools. Our
              PBX system offers a range of features to help you stay connected
              and productive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {featuresData.map(({ id, icon, title, paragraph }) => (
              <div
                key={id}
                className="border border-white/10 p-8 group relative hover:translate-y-[-5px] transition-transform duration-300"
              >
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-400/20 via-black to-black z-0"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    {icon}
                  </div>
                  <div className="text-center">
                    <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl lg:text-xl xl:text-2xl">
                      {title}
                    </h3>
                    <p className="text-base font-medium leading-relaxed text-gray-400">
                      {paragraph}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturesPage;
