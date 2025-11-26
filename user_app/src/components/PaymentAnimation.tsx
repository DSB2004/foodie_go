import Lottie from "lottie-react";
import process from "@/assets/processing.json";
import success from "@/assets/payment.json";

export function PaymentAnimation({ processing }: { processing: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-6">
      <Lottie
        animationData={processing ? process : success}
        loop={processing}
        height={250}
        width={400}
        className="w-96 h-56"
      />
      <p className="text-sm text-muted-foreground mt-2">
        {processing
          ? "Processing your order..."
          : "Order placed! Redirecting..."}
      </p>
    </div>
  );
}
