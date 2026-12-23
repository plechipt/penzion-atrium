"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/UI/popover";
import { cn } from "@/utils/cn";
import { Label } from "@/components/UI/label";
import { Button } from "@/components/UI/button";
import { Calendar } from "@/components/UI/calendar";

import { format } from "date-fns";
import { cs, de, enUS, pl } from "date-fns/locale";

const dateLocales = { cs, en: enUS, de, pl };

export function DatePicker({ date, setDate, label, placeholder }) {
  const locale = useLocale();
  const currentLocale = dateLocales[locale];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div>
          {label && <Label className="text-sm font-bold">{label}</Label>}
          <Button
            type="button"
            variant={"outline"}
            className={cn(
              "w-full justify-between text-left font-normal border border-neutral-200 dark:border-gray-600 bg-neutral-100 dark:bg-gray-800"
            )}
          >
            {date ? (
              format(date, "PPP", { locale: currentLocale })
            ) : (
              <span className="text-neutral-700 dark:text-neutral-300 text-base">{placeholder}</span>
            )}
            <CalendarIcon className="h-4 w-4 text-indigo-800" />
          </Button>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          locale={currentLocale}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
