import React from "react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Order your favorite food in{" "}
              <span className="text-primary">minutes</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover restaurants near you and get your food delivered fast.
              Fresh, hot, and delicious.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => navigate("/explore")}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl px-8 py-4 text-lg font-semibold"
              >
                Explore Restaurants
              </Button>
            </div>
          </div>
          <div className="relative hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop"
              alt="Delicious food"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
