import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

const Navbar = () => {
  const navItems = [
    { id: 1, label: "Home", target: "home" },
    { id: 2, label: "Services", target: "services" },
    { id: 3, label: "Contact Us", target: "contact" },
    { id: 4, label: "About Us", target: "about" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="flex items-center bg-black/45 justify-around h-16 py-3 z-50">
      <div className="flex items-center ml-4 justify-between gap-4 cursor-pointer">
        <img
          src="/logo.png"
          alt="logo"
          className="size-14"
          onClick={() => scrollToSection("home")}
        />
        <p className="text-lg font-bold uppercase tracking-tighter leading-5">
          Pawan Putra Akhand Bharat
        </p>
      </div>
      <div className="flex items-center gap-10 justify-between text-black font-semibold">
        {navItems.map((navItem) => (
          <button
            key={navItem.id}
            onClick={() => scrollToSection(navItem.target)}
            className="hover:font-bold text-md hover:scale-110 p-2 rounded-xl transition-all duration-300"
          >
            <p className="text-xl cursor-pointer">{navItem.label}</p>
          </button>
        ))}
      </div>
      <div onClick={() => scrollToSection("contact")} className="flex items-center gap-2 mr-4 hover:scale-110 rounded-full transition-all duration-500 cursor-pointer">
        <Button className="flex items-center cursor-pointer py-2">
          <p className="tracking-[1px]">Get In Touch</p>
          <ArrowRight />
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
