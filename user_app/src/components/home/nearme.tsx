import React from "react";
import { RestaurantCard, RestaurantCardLoader } from "./ui/restaurantCard";
import { usePopularNearMeStore } from "@/store/restaurant/popular.store";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function NearMe() {
  const { data, isLoading, isFetching } = usePopularNearMeStore();

  const isLoadingState = isLoading || isFetching || !data;

  const items = isLoadingState ? Array(4).fill(null) : data.restaurants;

  return (
    <section id="restaurants" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            Popular Restaurant Near Me
          </h2>
        </div>

        {/* Carousel */}
        <Carousel className="w-full">
          <CarouselContent className="-ml-2">
            {items.map((item, i) => (
              <CarouselItem
                key={i}
                className="pl-2 basis-full sm:basis-1/2 lg:basis-1/4"
              >
                {item ? (
                  <RestaurantCard key={i} {...item} />
                ) : (
                  <RestaurantCardLoader key={i} />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
