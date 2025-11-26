"use client";

import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function TagInput({ value = [], onChange, placeholder }: any) {
  const [input, setInput] = useState("");

  const addTag = () => {
    const val = input.trim();
    if (!val) return;
    if (!value.includes(val)) {
      onChange([...value, val]);
    }
    setInput("");
  };

  const removeTag = (tag: string) => {
    onChange(value.filter((t: any) => t !== tag));
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 mb-2">
        {value.map((tag: any) => (
          <div
            key={tag}
            className="px-3 py-1 bg-muted rounded-md flex items-center gap-2 text-sm"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="hover:text-red-500"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      <Input
        placeholder={placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addTag();
          }
        }}
      />
    </div>
  );
}
