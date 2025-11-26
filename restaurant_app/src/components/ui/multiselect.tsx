// components/MultiSelect.tsx
"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandInput,
  CommandEmpty,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MultiSelect({
  value = [],
  options,
  onChange,
  placeholder,
}: any) {
  const toggleValue = (val: string) => {
    if (value.includes(val)) {
      onChange(value.filter((v: any) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
          {value.length ? value.join(", ").replaceAll("_", " ") : placeholder}

          <ChevronsUpDown className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder={`Search ${placeholder}...`} />
          <CommandList>
            <CommandEmpty>No result found.</CommandEmpty>
            <CommandGroup>
              {options.map((opt: any) => (
                <CommandItem
                  key={opt}
                  value={opt}
                  onSelect={() => toggleValue(opt)}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value.includes(opt) ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {opt.replaceAll("_", " ")}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
