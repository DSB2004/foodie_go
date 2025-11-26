"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Upload } from "lucide-react";
import { useImageUpload } from "@/hooks/useImageUpload";

interface Props {
  value?: string;
  onChange: (value: string) => void;
  label?: string;
}

export function ImageUploadInput({ value, onChange, label }: Props) {
  const { uploadImage, isLoading } = useImageUpload();

  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (value && typeof value === "string") setPreview(value);
  }, [value]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file);
    if (url) {
      onChange(url);
      setPreview(url);
    } else {
      onChange("");
    }
  };

  return (
    <div className="space-y-3">
      {label && <p className="font-medium text-sm">{label}</p>}
      <div className="flex items-center justify-center relative w-full h-48 border rounded-md bg-muted overflow-hidden">
        {preview ? (
          <>
            <Image src={preview} alt="Preview" fill className="object-cover" />

            {value && !isLoading && (
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute bottom-2 right-2"
                onClick={() => {
                  setPreview(null);
                  onChange("");
                }}
              >
                <Trash2 size={18} />
              </Button>
            )}
          </>
        ) : (
          <p className="text-xs text-muted-foreground">No image uploaded</p>
        )}

        {isLoading && (
          <div className="absolute inset-0 bg-muted flex items-center justify-center">
            <Loader2 className="animate-spin" size={28} />
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={isLoading}
        onChange={handleFileSelect}
      />

      <Button
        type="button"
        variant="outline"
        disabled={isLoading}
        className="w-full"
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="mr-2 h-4 w-4" />
        {preview ? "Change Image" : "Upload Image"}
      </Button>
    </div>
  );
}
