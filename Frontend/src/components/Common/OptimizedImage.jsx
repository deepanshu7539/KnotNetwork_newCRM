import { useState, useEffect, useRef } from "react";
import { isSlowConnection, getImageQuality, getImagePlaceholder } from "../../utils/imageOptimization";

const OptimizedImage = ({ 
  src, 
  alt, 
  className = "", 
  priority = false, 
  fallback = null,
  onLoad = null,
  onError = null,
  placeholder = null,
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [hasError, setHasError] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const imgRef = useRef(null);

  // Use connection-aware settings
  const isSlow = isSlowConnection();
  const imageQuality = getImageQuality();

  useEffect(() => {
    // If priority is true, load immediately
    if (priority) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: isSlow ? '100px' : '50px', // Larger margin for slow connections
        threshold: 0.1
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority, isSlow]);

  const handleImageLoad = () => {
    setIsLoaded(true);
    setShowPlaceholder(false);
    if (onLoad) onLoad();
  };

  const handleImageError = (e) => {
    setHasError(true);
    setShowPlaceholder(false);
    if (onError) onError(e);
  };

  // Show fallback if provided and there's an error
  if (hasError && fallback) {
    return fallback;
  }

  // Use provided placeholder or generate one
  const placeholderSrc = placeholder || getImagePlaceholder(src);

  return (
    <div ref={imgRef} className={`relative ${className}`}>
      {/* Placeholder image */}
      {showPlaceholder && !isLoaded && !hasError && (
        <img
          src={placeholderSrc}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-sm scale-105"
          style={{ filter: 'blur(10px)' }}
        />
      )}
      
      {/* Skeleton placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gray-300 animate-pulse rounded" />
      )}
      
      {/* Actual image */}
      {isInView && !hasError && (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          loading={priority ? "eager" : "lazy"}
          onLoad={handleImageLoad}
          onError={handleImageError}
          style={{
            imageRendering: imageQuality < 1 ? 'pixelated' : 'auto'
          }}
          {...props}
        />
      )}
      
      {/* Default fallback placeholder */}
      {hasError && !fallback && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center rounded">
          <div className="text-gray-400 text-2xl font-bold">
            {alt ? alt.charAt(0).toUpperCase() : '?'}
          </div>
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;
