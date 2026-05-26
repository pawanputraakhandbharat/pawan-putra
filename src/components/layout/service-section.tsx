import ServiceCard from "../common/service-card";

const ServiceSection = () => {
  const premiumServices = [
    {
      id: 1,
      icon: "/cctv.png",
      label: "CCTV Camera",
      desc: "HD/IP camera installation, DVR/NVR setup, maintenance, and surveillance solutions.",
    },
    {
      id: 2,
      icon: "/solar.png",
      label: "Solar Panel",
      desc: "Solar panel supply, installation, inverters, and maintenance for homes and businesses.",
    },
    {
      id: 3,
      icon: "/rent.png",
      label: "Rent & Flat Selling",
      desc: "Property listing, brokerage, buying, selling, and rental management services.",
    },
    {
      id: 4,
      icon: "/construction.png",
      label: "Construction Work",
      desc: "Construction, renovation, and turnkey building services including planning and execution.",
    },
    {
      id: 5,
      icon: "/isp.png",
      label: "ISP Network Solution",
      desc: "ISP network design and deployment: LAN, WiFi, fiber, routing, and bandwidth management.",
    },
    {
      id: 6,
      icon: "/isp-product.png",
      label: "ISP Product & Sales",
      desc: "Sales of ISP hardware and accessories: routers, switches, ONT/ONU, and networking products.",
    },
    {
      id: 7,
      icon: "/it-support.png",
      label: "IT Support",
      desc: "IT support and maintenance: troubleshooting, hardware setup, and system administration.",
    },
    {
      id: 8,
      icon: "/campus.png",
      label: "Network Setup & Campus Area Network Solution",
      desc: "Campus network design and implementation: structured cabling, switches, and managed WiFi.",
    },
    {
      id: 9,
      icon: "/web-app.png",
      label: "Website, App & Software Development",
      desc: "Custom website, mobile app, and software development services for businesses and startups.",
    },
    {
      id: 10,
      icon: "/digital-marketing.png",
      label: "Digital Marketing Agency",
      desc: "Digital marketing services: SEO, social media, PPC, content strategy, and branding.",
    },
    {
      id: 11,
      icon: "/offline-market.png",
      label: "All Type Offline Marketing",
      desc: "Offline marketing: brochures, banners, hoardings, flyers, and local promotional campaigns.",
    },
    {
      id: 12,
      icon: "/interior.png",
      label: "Architecture & Interior Design",
      desc: "Architecture and interior design: planning, 3D visuals, renovation, and turnkey consultancy.",
    },
  ];
  return (
    <section
      id="services"
      className="flex flex-col w-full justify-start px-6 py-10 md:py-16 md:min-h-screen"
    >
      <header className="flex items-center mb-6 flex-col gap-6 justify-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-center">
          Our Premium Services
        </h1>
        <p className="text-md text-gray-500 text-center max-w-2xl">
          One company for your security, internet, marketing, property and
          infrastructure needs.
        </p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {premiumServices.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            label={service.label}
            desc={service.desc}
          />
        ))}
      </div>
    </section>
  );
};
export default ServiceSection;
