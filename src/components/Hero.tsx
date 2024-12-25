/**
 * @copyright 2024 tushxr05
 * @license Apache-2.0
 */

// components
import { Button } from "./ui/button";

// constants
import { heroData } from "@/constants";

// assets
// import { heroBanner } from "@/assets";
import { bannerVideo } from "@/assets";

const Hero = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="container text-center">
        <div className="max-w-screen-md mx-auto">
          <p className="text-sm uppercase tracking-wider bg-secondary/50 text-secondary-foreground max-w-max mx-auto px-3 py-1 rounded-full border-t border-blue-500/10 backdrop-blur-3xl mb-6 md:mb-10">
            {heroData.sectionSubtitle}
          </p>

          <h2 className="text-4xl font-semibold !leading-tight mb-4 md:text-5xl md:mb-5 lg:text-6xl">
            {heroData.sectionTitle}
            <span className="relative isolate ms-4">
              {heroData.decoTitle}

              <span className="absolute -z-10 top-0 -left-6 -right-4 bottom-0.5 bg-foreground/5 rounded-full px-8 ms-3 border-t border-foreground/20 shadow-[inset_0px_0px_30px_0px] shadow-foreground/20 md:top-3 md:bottom-1 lg:top-4 lg:bottom-2"></span>
            </span>
          </h2>

          <p className="text-muted-foreground md:text-xl">{heroData.sectionText}</p>

          <div className="flex justify-center gap-2 mt-6 md:mt-10">
            <Button className="bg-[#F1943A] hover:bg-[#C1742E] text-base">Start Free Trial</Button>
            <Button variant="ghost" className="text-base">Watch Demo</Button>
          </div>
        </div>

        <div className="relative mt-12 max-w-screen-xl mx-auto isolate rounded-xl md:mt-16">
          {/* Video */}
          <figure className="bg-background/60 border border-yellow-600 backdrop-blur-3xl rounded-xl shadow-2xl overflow-hidden">
            <video
              className="w-full h-auto"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={bannerVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </figure>

          {/* Glow background effect */}
          <div className="absolute bg-[#F1943A] inset-5 blur-[50px] -z-10"></div>
          <div className="absolute inset-0 bg-[#F1943A] blur-[200px] scale-y-75 scale-x-125 rounded-full -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
