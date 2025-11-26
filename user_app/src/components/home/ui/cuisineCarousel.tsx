import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { Cuisine, CUISINES } from "@/static/cuisine";
type Props = {
  onSelect?: (cuisine: Cuisine) => void;
  selected?: Cuisine | null;
};

export const CuisineCarousel: React.FC<Props> = ({ onSelect, selected }) => {
  const navigate = useNavigate();

  return (
    <section className="w-full py-4">
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {CUISINES.map((c) => {
            const isActive = selected === c.key;

            return (
              <CarouselItem
                key={c.key}
                className="pl-2 md:pl-4 basis-1/3 md:basis-1/4 lg:basis-1/6"
              >
                <button
                  onClick={() => {
                    onSelect?.(c.key);
                    navigate(`/explore?cuisine=${c.key}`);
                  }}
                  className="flex flex-col items-center focus:outline-none 
                             transition-transform hover:scale-105"
                >
                  <div
                    className={`relative h-24 w-24 md:h-36 md:w-36 rounded-full 
                                overflow-hidden shadow-lg border-4 
                                transition-all ${
                                  isActive
                                    ? "ring-4 ring-yellow-300 border-yellow-400"
                                    : "border-gray-200"
                                }`}
                  >
                    <img
                      src={c.image}
                      alt={c.label}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                    {/* Label */}
                    <p className="absolute bottom-1 w-full text-center text-xs text-white font-semibold drop-shadow">
                      {c.label}
                    </p>
                  </div>
                </button>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
};

export default CuisineCarousel;
