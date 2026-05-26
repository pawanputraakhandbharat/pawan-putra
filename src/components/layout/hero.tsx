import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      className="relative w-full min-h-[70vh] md:h-screen flex items-center pt-16 md:pt-20"
    >
      <div
        className="absolute inset-0 bg-center bg-fixed bg-no-repeat  blur-xl "
        style={{ backgroundImage: "url('/logo.png')" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-32">
        <div className="flex items-center mb-4 gap-2 rounded-full px-3 py-1 bg-white/20 backdrop-blur-sm w-fit">
          <div className="p-1 bg-original rounded-full size-2" />
          <span className="font-semibold">
            Multi-Service Tech & Business Solutions
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gray-200 leading-tight">
          One Company, Multiple Solutions, Endless Possibilities.
        </h1>
        <p className="mt-4 max-w-2xl text-xl font-semibold text-black/90">
          Powering Security, Connectivity & Growth
        </p>
        <p className="mt-4 max-w-2xl text-lg text-white/70">
          From CCTV Camera Security and Solar Energy IT Support , Digital
          Marketing, Website App and Software Development ETC. — Services Across INDIA .
        </p>
        <div className="mt-8 flex gap-3">
          <Button>Get started</Button>
          <Button variant="outline">Learn more</Button>
        </div>
        <div></div>
      </div>
    </section>
  );
};

export default Hero;
