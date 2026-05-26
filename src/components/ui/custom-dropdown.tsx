import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type Option = { value: string; label: string };

interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  id?: string;
}

export default function CustomDropdown({
  value,
  onChange,
  options,
  placeholder = "Select...",
  id,
}: CustomDropdownProps) {
  const [open, setOpen] = React.useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <div className="relative inline-block w-full text-left">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        className="w-full rounded-md border px-3 py-2 text-sm flex items-center justify-between bg-white dark:bg-neutral-900"
      >
        <span
          className={`truncate ${selected ? "text-gray-900 dark:text-white" : "text-gray-500"}`}
        >
          {selected ? selected.label : placeholder}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>

      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute z-50 mt-2 w-full bg-white dark:bg-neutral-900 rounded-md border shadow-lg max-h-56 overflow-auto"
          onBlur={() => setOpen(false)}
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={opt.value === value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`px-3 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-neutral-800 ${opt.value === value ? "bg-gray-100 dark:bg-neutral-800 font-semibold" : ""}`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
