import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "@clerk/clerk-react";
import { useAuthStore } from "@/store/authStore";

export function AddAddressModal() {
  const { getToken } = useAuth();
  const { user } = useAuthStore();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingLocation, setFetchingLocation] = useState(false);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);

  const [form, setForm] = useState({
    label: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    landmark: "",
    lat: "",
    lon: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setFetchingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setForm((prev) => ({
          ...prev,
          lat: latitude.toString(),
          lon: longitude.toString(),
        }));
        setUseCurrentLocation(true);
        toast.success("Location fetched successfully!");
        setFetchingLocation(false);
      },
      (error) => {
        console.error("Error fetching location:", error);
        toast.error("Unable to fetch location. Please enable location access.");
        setFetchingLocation(false);
      }
    );
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const token = await getToken();

      if (!token) {
        toast.error("Login required.");
        return;
      }

      if (!form.label.trim()) {
        toast.error("Please enter an address label.");
        return;
      }

      if (!form.address.trim()) {
        toast.error("Please enter an address.");
        return;
      }

      const created = await useAuthStore.getState().addAddress(token, form);

      if (!created) {
        toast.error("Failed to add address.");
        return;
      }

      // Update UI instantly
      useAuthStore.setState((prev) => ({
        user: {
          ...prev.user!,
          addresses: [...prev.user!.addresses, created],
        },
      }));

      toast.success("Address added.");
      setOpen(false);
      setForm({
        label: "",
        address: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
        landmark: "",
        lat: "",
        lon: "",
      });
      setUseCurrentLocation(false);
    } catch (error) {
      console.error(error);
      toast.error("Error saving address.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Address</Button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Address</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div>
            <Label>Label (Home / Work)</Label>
            <Input
              name="label"
              value={form.label}
              onChange={handleChange}
              placeholder="Home, Work..."
            />
          </div>

          <div>
            <Label>Address</Label>
            <Input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Street, Area"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>City</Label>
              <Input name="city" value={form.city} onChange={handleChange} />
            </div>
            <div>
              <Label>State</Label>
              <Input name="state" value={form.state} onChange={handleChange} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Pincode</Label>
              <Input
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label>Country</Label>
              <Input
                name="country"
                value={form.country}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <Label>Landmark (optional)</Label>
            <Input
              name="landmark"
              value={form.landmark}
              onChange={handleChange}
            />
          </div>

          {/* Location Section */}
          <div className="border-t pt-4">
            <div className="flex items-center gap-3 mb-4">
              <input
                type="checkbox"
                id="useLocation"
                checked={useCurrentLocation}
                onChange={(e) => {
                  setUseCurrentLocation(e.target.checked);
                  if (!e.target.checked) {
                    setForm((prev) => ({ ...prev, lat: "", lon: "" }));
                  }
                }}
                className="h-4 w-4 rounded border-gray-300 cursor-pointer"
              />
              <Label htmlFor="useLocation" className="cursor-pointer mb-0">
                Use Current Location
              </Label>
              {useCurrentLocation && form.lat && form.lon && (
                <span className="text-xs text-green-600 font-medium">
                  ✓ Location set
                </span>
              )}
            </div>

            {useCurrentLocation ? (
              <Button
                type="button"
                variant="outline"
                onClick={handleGetCurrentLocation}
                disabled={fetchingLocation}
                className="w-full mb-4"
              >
                {fetchingLocation
                  ? "Fetching location..."
                  : "Get Current Location"}
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Latitude</Label>
                  <Input
                    name="lat"
                    value={form.lat}
                    onChange={handleChange}
                    placeholder="0.0000"
                  />
                </div>
                <div>
                  <Label>Longitude</Label>
                  <Input
                    name="lon"
                    value={form.lon}
                    onChange={handleChange}
                    placeholder="0.0000"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button disabled={loading} onClick={handleSave}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
