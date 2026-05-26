interface ServiceCardProps {
  icon: React.ReactNode | string;
  label: string;
  desc: string;
}

const ServiceCard = ({ icon, label, desc }: ServiceCardProps) => {
  return (
    <article className="group flex flex-col w-full max-w-sm h-auto dark:bg-neutral-900 rounded-xl shadow-md p-6 gap-3 cursor-pointer transform transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center justify-center size-10 rounded-lg text-primary transform transition-transform duration-300 group-hover:scale-110">
        {typeof icon === "string" ? (
          <img src={icon} alt={label} className="size-full object-contain" />
        ) : (
          icon
        )}
      </div>

      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {label}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{desc}</p>
    </article>
  );
};

export default ServiceCard;
