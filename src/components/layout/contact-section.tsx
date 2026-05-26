import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import CustomDropdown from "@/components/ui/custom-dropdown";

interface FormStateTypes {
  name: string;
  mobile: string;
  service: string;
  additional: string;
}

const ContactSection = () => {
  const [form, setForm] = useState<FormStateTypes>({
    name: "",
    mobile: "",
    service: "",
    additional: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      alert("feature coming soon...");
      console.log(form);
      setForm({ name: "", mobile: "", service: "", additional: "" });
    } catch (error: unknown) {}
  };

  return (
    <section id="contact" className="w-full flex flex-col items-center -mt-20 mb-10 justify-center px-6 py-12">
      <div className="w-full max-w-3xl bg-primary/5 dark:bg-primary/10 rounded-xl p-8 md:p-12 shadow-md text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-original">
          Need service or business solution?
        </h2>
        <p className="mt-3 text-sm md:text-base text-gray-700 dark:text-gray-200">
          Contact us for Queries.
        </p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <Button className="cursor-pointer"
            onClick={() =>
              document
                .getElementById("contact-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get In Touch
          </Button>
          <a
            href="tel:+91 8181888080"
            className="text-sm text-primary underline"
          >
            Call Us
          </a>
        </div>
      </div>

      <div className="w-full flex flex-col md:flex-row items-start md:items-stretch gap-6">
        <div className="flex-1 mt-6 p-6 rounded-xl bg-white/60 dark:bg-neutral-900/60 shadow-sm min-h-65">
          <h3 className="text-xl font-bold mb-6">Contact details</h3>
          <div className="flex flex-col gap-6">
            <div className="flex-1 flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-medium">Call / WhatsApp</div>
                <a
                  href="tel:+918181888080"
                  className="text-sm text-primary block"
                >
                  +91 81818 88080
                </a>
                <a
                  href="https://wa.me/918181888080"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-gray-600 block"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex-1 flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-medium">Email</div>
                <a
                  href="mailto:pawanputraakhandbharat@gmail.com"
                  className="text-sm text-primary"
                >
                  pawanputraakhandbharat@gmail.com
                </a>
              </div>
            </div>

            <div className="flex-1 flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-medium">Address</div>
                <div className="text-sm text-gray-600">Arjunganj, Lucknow</div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-sm text-gray-700 dark:text-gray-300">
            <MessageSquare className="inline-block w-4 h-4 mr-2" />
            Share your requirement and our team will contact you shortly.
          </div>
        </div>
        <form
          id="contact-form"
          className="flex-1 mt-6 p-6 rounded-xl bg-white/60 dark:bg-neutral-900/60 shadow-sm min-h-65"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/40"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile number
              </label>
              <input
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                required
                type="tel"
                className="w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/40"
                placeholder="+91 9XXXXXXXXX"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">Service</label>
            <CustomDropdown
              id="service"
              value={form.service}
              onChange={(v) => setForm((s) => ({ ...s, service: v }))}
              options={[
                { value: "CCTV", label: "CCTV Camera" },
                { value: "ISP", label: "Internet Service (ISP)" },
                { value: "Solar", label: "Solar" },
                { value: "Networking", label: "Networking" },
                { value: "Marketing", label: "Digital Marketing" },
                { value: "RealEstate", label: "Real Estate" },
                { value: "Construction", label: "Construction" },
                { value: "Interior", label: "Interior" },
                { value: "IT", label: "Software / IT" },
              ]}
              placeholder="Select a service"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">
              Additional requirement
            </label>
            <textarea
              name="additional"
              value={form.additional}
              onChange={handleChange}
              rows={4}
              className="w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:ring-primary/40"
              placeholder="Describe your requirement (optional)"
            />
          </div>

          <div className="mt-4 flex justify-end">
            <Button type="submit">Send request</Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
