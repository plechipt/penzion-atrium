"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/UI/select.jsx";

const Dropdown = ({ value, onChange, options, divClass, label }) => {
  // Select only works with string values, so options are matched by index
  const selectedIndex = options.indexOf(value);

  return (
    <div className={divClass}>
      <Select
        value={selectedIndex === -1 ? "" : String(selectedIndex)}
        onValueChange={(index) => onChange(options[Number(index)])}
      >
        <SelectTrigger
          aria-label={label}
          className="bg-white dark:bg-popover border-gray-300 dark:border-gray-600 rounded px-2 py-3 h-auto gap-2 focus-visible:ring-2"
        >
          <SelectValue placeholder={value}>{value}</SelectValue>
        </SelectTrigger>
        <SelectContent className="min-w-0 bg-white dark:bg-popover border-gray-300 dark:border-gray-600 rounded">
          {options.map((option, index) => (
            <SelectItem
              key={index}
              value={String(index)}
              className="cursor-pointer px-2 py-2 focus:bg-gray-200 dark:focus:bg-gray-700"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default Dropdown;
