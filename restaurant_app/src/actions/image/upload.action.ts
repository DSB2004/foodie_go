"use server";
import { ImageAPI } from "@/api/image.api";

export const upload = async (file: File) => {
  const MAX_SIZE = 250 * 1024;
  console.log("called", file.size > MAX_SIZE);
  if (!file) {
    return { success: false, message: "No file provided" };
  }

  if (file.size > MAX_SIZE) {
    return {
      success: false,
      url: null,
      message: "File size exceeds 250KB limit",
    };
  }

  try {
    const formdata = new FormData();
    formdata.set("image", file);

    const res = await ImageAPI.post("/upload", formdata);

    return {
      success: true,
      url: res.data.url,
      message: "Image uploaded successfully",
    };
  } catch (error) {
    return {
      success: false,
      url: null,
      message: "Upload failed",
    };
  }
};
