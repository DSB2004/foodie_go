import React, { useState } from "react";
import { CuisineCarousel } from "./ui/cuisineCarousel";
import { useSearchParams } from "react-router-dom";
export default function Cuisine() {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleCuisineSelect = (cuisine: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (cuisine) {
      newParams.set("cuisine", cuisine);
    } else {
      newParams.delete("cuisine");
    }
    setSearchParams(newParams);
    setSelectedCuisine(cuisine);
  };
  const cuisineFilter = searchParams.get("cuisine");
  const [selectedCuisine, setSelectedCuisine] = useState(cuisineFilter || "");
  return (
    <section id="features" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 gap-12 flex flex-col">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Explore Cuisines
          </h2>
          <p className="text-xl text-muted-foreground">
            Discover a wide range of cuisines
          </p>
        </div>
        <div>
          <CuisineCarousel
            selected={selectedCuisine as any}
            onSelect={handleCuisineSelect}
          />
        </div>
      </div>
    </section>
  );
}
