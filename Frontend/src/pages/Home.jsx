"use client";

import React, { useEffect, useRef, useState, Suspense, lazy } from "react";
import { Link } from "react-router-dom";

// Lazy load heavy UI sections (code-splitting)
const FeaturesPage = lazy(() => import("../components/features"));
const Video = lazy(() => import("../components/Video"));
const AboutSection = lazy(() => import("../components/AboutSection"));
const Testimonials = lazy(() => import("../components/Testimonial"));
const Blog = lazy(() => import("./Blog"));

function Globe({ className = "", size = 500 }) {
  const canvasRef = useRef(null);
  const observerRef = useRef(null);
  const destroyRef = useRef(() => {});
  const phiRef = useRef(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e.isIntersecting) {
          initGlobe();
          observerRef.current.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observerRef.current.observe(canvasEl);

    return () => {
      observerRef.current?.disconnect();
      try {
        destroyRef.current?.();
      } catch {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initGlobe = async () => {
    if (loaded) return;
    setLoaded(true);

    let createGlobe;
    try {
      createGlobe = (await import("cobe")).default;
    } catch (err) {
      console.error("Failed to load globe library (cobe)", err);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    const internalSize = Math.min(600, Math.max(300, size));
    canvas.width = Math.round(internalSize * devicePixelRatio);
    canvas.height = Math.round(internalSize * devicePixelRatio);
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const MAP_SAMPLES = 6000;
    let lastTime = 0;

    destroyRef.current = createGlobe(canvas, {
      devicePixelRatio,
      width: canvas.width,
      height: canvas.height,
      phi: 0,
      theta: 0,
      dark: 1,
      diffuse: 1.2,
      scale: 1,
      mapSamples: MAP_SAMPLES,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.9],
      markerColor: [0.9, 0.5, 1],
      glowColor: [0.2, 0.2, 1],
      offset: [0, 0],
      markers: [
        { location: [37.7595, -122.4367], size: 0.03 },
        { location: [40.7128, -74.006], size: 0.1 },
        { location: [51.5074, -0.1278], size: 0.05 },
        { location: [35.6762, 139.6503], size: 0.05 },
        { location: [22.3193, 114.1694], size: 0.03 },
        { location: [-33.8688, 151.2093], size: 0.03 },
      ],
      onRender: (state) => {
        const now = Date.now();
        if (now - lastTime > 33) {
          state.phi = phiRef.current;
          phiRef.current += 0.005;
          lastTime = now;
        }
      },
    });
  };

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <canvas
        id="cobe"
        ref={canvasRef}
        className="relative z-10 rounded-full"
        aria-hidden
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-black to-black z-0" />
        <div className="max-w-6xl mx-auto py-10 md:py-20 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-12 md:mb-0 md:pr-12">
              <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter mb-6 leading-tight">
                <span className="bg-clip-text text-white bg-gradient-to-r from-indigo-400 to-purple-400">
                  Connect
                </span>{" "}
                your world with precision
              </h1>
              <p className="text-gray-300 text-md md:text-lg mb-8 max-w-lg font-extralight tracking-wide">
                The flexible communication network offered by Knot Network LLC
                Support startups and established companies, boosting
                productivity via easy interaction with their loyal clients.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-white text-black font-light rounded-md px-6 py-3 hover:bg-opacity-90 transition-all"
                >
                  Contact Us
                </Link>
                <Link
                  to="/about"
                  className="bg-transparent border border-gray-700 rounded-md px-6 py-3 hover:bg-white/5 transition-all"
                >
                  About Us
                </Link>
              </div>
            </div>

            <div className="md:w-1/2 relative">
              <div className="relative h-[500px] w-[500px] max-w-full mx-auto flex items-center justify-center">
                <Globe size={500} />
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent my-16" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center text-center">
            <div>
              <p className="text-4xl font-light mb-1 tracking-tight text-white">
                93%
              </p>
              <p className="text-gray-400 font-extralight">Faster workflow</p>
            </div>
            <div>
              <p className="text-4xl font-light mb-1 tracking-tight text-white">
                10k+
              </p>
              <p className="text-gray-400 font-extralight">Global users</p>
            </div>
            <div>
              <p className="text-4xl font-light mb-1 tracking-tight text-white">
                24/7
              </p>
              <p className="text-gray-400 font-extralight">Support available</p>
            </div>
            <div>
              <p className="text-4xl font-light mb-1 tracking-tight text-white">
                99.9%
              </p>
              <p className="text-gray-400 font-extralight">Uptime guarantee</p>
            </div>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-gray-400">
            Loading features...
          </div>
        }
      >
        <FeaturesPage />
      </Suspense>
      <Suspense
        fallback={
          <div className="py-12 text-center text-gray-400">
            Loading video...
          </div>
        }
      >
        <Video />
      </Suspense>
      <Suspense
        fallback={
          <div className="py-12 text-center text-gray-400">
            Loading about section...
          </div>
        }
      >
        <AboutSection />
      </Suspense>
      <Suspense
        fallback={
          <div className="py-12 text-center text-gray-400">
            Loading testimonials...
          </div>
        }
      >
        <Testimonials />
      </Suspense>
      <Suspense
        fallback={
          <div className="py-12 text-center text-gray-400">Loading blog...</div>
        }
      >
        <Blog />
      </Suspense>
    </>
  );
}
