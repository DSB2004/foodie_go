"use client";

import { useState } from "react";
import { upload } from "@/actions/image/upload.action";
import { toast } from "sonner";
export function useImageUpload() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File): Promise<string | null> => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await upload(file);
      console.log("UPLOAD URL", res.url);
      if (!res.success || res.url === null) {
        toast.warning(res.message ?? "Image upload failed");
        setError(res.message);
      }
      return res.url;
    } catch (err: any) {
      setError("Failed to upload image");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    uploadImage,
    isLoading,
    error,
  };
}
