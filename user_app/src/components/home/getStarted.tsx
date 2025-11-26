import React from "react";
import { Button } from "../ui/button";
export default function GetStarted() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
          Ready to order?
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Join thousands of happy customers enjoying delicious food delivered to
          their doorstep
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="rounded-2xl px-8 py-4 text-lg font-semibold"
        >
          Get Started Now
        </Button>
      </div>
    </section>
  );
}
