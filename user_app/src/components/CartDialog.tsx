// src/components/GlobalCart.tsx
import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/provider/cart.provider";
import { useNavigate } from "react-router-dom";

export default function GlobalCart() {
  const [open, setOpen] = useState(false);
  const { cart, addOrUpdateItem, total } = useCart();
  const cartItems = Object.values(cart);
  const navigate = useNavigate();
  return (
    <>
      {cartItems.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
              <div className="group relative bg-card border rounded-full px-6 py-3 shadow-lg flex items-center gap-4 cursor-pointer">
                <ShoppingCart className="h-6 w-6" />
                <span>
                  {cartItems.length} items | ₹{total.toFixed(2)}
                </span>

                <div className="absolute -top-24 -right-8 w-48 p-3 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-semibold mb-1">Cart Preview</p>
                  {cartItems.slice(0, 3).map((item) => (
                    <div
                      key={item.dishId}
                      className="flex justify-between text-sm"
                    >
                      <span>{item.name}</span>
                      <span>₹{item.totalPrice}</span>
                    </div>
                  ))}
                  {cartItems.length > 3 && <span>...and more</span>}
                </div>
              </div>
            </DialogTrigger>

            <DialogContent className="max-w-3xl w-full">
              <DialogHeader>
                <DialogTitle>Your Cart</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 max-h-[70vh] overflow-y-auto">
                {cartItems.map((item) => (
                  <div
                    key={item.dishId}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ₹{item.singlePrice} x {item.quantity} = ₹
                        {item.totalPrice}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addOrUpdateItem(item, -1)}
                        className="p-1 border rounded-full"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => addOrUpdateItem(item, 1)}
                        className="p-1 border rounded-full"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <div className="flex justify-end mt-6">
                  <Button
                    className="w-full"
                    onClick={() => {
                      setOpen(false);
                      navigate("/checkout");
                    }}
                  >
                    Checkout
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </>
  );
}
