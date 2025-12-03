import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import servicesData from "../data/servicesData"
import OptimizedImage from "../components/Common/OptimizedImage";
import { preloadImages } from "../utils/imageOptimization";

const slugify = (str) => str.toLowerCase().replace(/\s+/g, "-");

export default function Services() {
  const [loadedImages, setLoadedImages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Preload critical images (first 3)
  useEffect(() => {
    const criticalImages = servicesData.slice(0, 3).map(service => service.image);
    preloadImages(criticalImages);
  }, []);

  const handleImageLoad = () => {
    setLoadedImages(prev => prev + 1);
  };

  useEffect(() => {
    // Show content after first few images are loaded
    if (loadedImages >= Math.min(3, servicesData.length)) {
      setIsLoading(false);
    }
  }, [loadedImages]);

  return (
    <section className="pt-20 pb-12 lg:pt-[120px] lg:pb-[90px]">
      <div className="container max-w-6xl mx-auto">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-12 max-w-[510px] text-center lg:mb-20">
              <h2 className="mb-3 text-3xl font-bold leading-[1.2] text-black sm:text-4xl md:text-[40px]">
                Our Services
              </h2>
              <p className="text-base text-body-color">
                Comprehensive telecommunication solutions to help your business stay connected and grow
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="wow fadeInUp group relative overflow-hidden rounded-lg bg-white shadow-1 duration-300 hover:shadow-3"
              data-wow-delay={`${(index * 0.1).toFixed(1)}s`}
            >
              <Link
                to={`/services/${slugify(service.title)}`}
                className="relative block hover:no-underline"
              >
                <div className="relative h-[240px] w-full overflow-hidden">
                  <OptimizedImage
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full group-hover:scale-110 transition-transform duration-300"
                    priority={index < 2}
                    onLoad={handleImageLoad}
                  />
                  <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/40" />
                </div>
                <div className="py-8 px-4">
                  <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="text-base text-body-color">
                    {service.description}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-gray-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
              <span>Loading services...</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}



