import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex gap-3">
            <div className="flex items-center justify-center p-1 h-fit bg-white rounded-xl">
              <img src="logo.png" alt="logo" className="size-10" />
            </div>
          <div className="flex flex-col">
            <h4 className="font-bold text-white">
              PAWAN PUTRA AKHAND BHARAT PVT LTD
            </h4>
            <p className="text-sm text-gray-300 ">
              Powering Security, Connectivity & Growth
            </p>
          </div>
          </div>

          <div>
            <h5 className="font-semibold text-white">Services</h5>
            <p className="text-sm text-gray-300 mt-2">
              CCTV • ISP • Solar • Networking • Marketing • Real Estate •
              Construction • Interior • IT Support
            </p>
          </div>

          <div>
            <h5 className="font-semibold text-white">Contact</h5>
            <div className="mt-2 space-y-2">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-white" />
                <a
                  href="tel:+918181888080"
                  className="text-sm text-white hover:text-gray-300"
                >
                  +91 81818 88080
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-white" />
                <a
                  href="mailto:pawanputraakhandbharat@gmail.com"
                  className="text-sm text-white hover:text-gray-300"
                >
                  pawanputraakhandbharat@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-white" />
                <p className="text-sm text-white">Arjunganj, Lucknow</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-center text-sm text-gray-300">
          <div className="text-center">
            &copy; {year} PAWAN PUTRA AKHAND BHARAT PVT LTD All rights
            reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
