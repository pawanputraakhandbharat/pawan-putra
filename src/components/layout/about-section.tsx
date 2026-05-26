import {
  ChartNoAxesColumnIncreasing,
  Handshake,
  ShieldCheck,
  SquareCheck,
  Wallet,
  Zap,
} from "lucide-react";

const AboutSection = () => {
  const aboutChips = [
    { id: 1, icon: SquareCheck, label: "Trusted Local Service" },
    { id: 2, icon: Zap, label: "Fast Response" },
    { id: 3, icon: Wallet, label: "Affordable Pricing" },
    { id: 4, icon: ChartNoAxesColumnIncreasing, label: "Growth Focused" },
    { id: 5, icon: Handshake, label: "Tie-Up Model" },
    { id: 6, icon: ShieldCheck, label: "Quality Support" },
  ];
  const howWeWork = [
    { id: 1, label: "Consult", desc: "We understand your need." },
    { id: 2, label: "Plan", desc: "We suggest best solution." },
    { id: 3, label: "Quote", desc: "Clear pricing and scope." },
    { id: 4, label: "Execute", desc: "Professional installation/work." },
    { id: 5, label: "Support", desc: "After-service support." },
  ];
  return (
    <section
      id="about"
      className="flex flex-col w-full space-y-8 items-center justify-start px-6 py-8 md:py-12"
    >
      <div className="max-w-3xl text-center space-y-4 mt-10">
        <h1 className="text-3xl md:text-5xl lg:text-6xl -mt-20 font-bold mb-10">
          About Our Company
        </h1>
        <p className="text-base md:text-lg text-gray-500 dark:text-gray-300">
          Pawan Putra Akhand Bharat Pvt. Ltd. is a multi-service company built
          to provide reliable, affordable and scalable solutions for modern
          customers and businesses.
        </p>
        <p className="text-base md:text-lg text-gray-500 dark:text-gray-300">
          Our aim is to become a trusted local partner for security,
          connectivity, marketing, real estate and infrastructure projects.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        {aboutChips.map(({ id, icon: Icon, label }) => (
          <div
            key={id}
            className="flex items-center gap-3 px-4 py-2 border rounded-xl bg-white/60 dark:bg-neutral-900/60"
          >
            <div className="w-9 h-9 flex items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <div className="flex flex-col justify-center">
          <h1 className="text-center text-4xl font-bold mb-2">How We Work</h1>
          <p>Simple, transparent and professional execution process.</p>
        </div>
      </div>
      <div className="w-full p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
          {howWeWork.map(({ id, label, desc }) => (
            <div
              key={id}
              className="flex items-start gap-4 p-4 border rounded-lg bg-white/50 dark:bg-neutral-900/50"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black text-white font-bold">
                {id}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{label}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
