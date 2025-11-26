"use client";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Star,
  Award,
  Calendar,
  LogOut,
  Bike,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { useAuthStore } from "@/store/auth.store";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import { useCallback, useEffect, useState } from "react";

const Profile = () => {
  const navigate = useNavigate();
  const { signOut, isSignedIn, getToken } = useAuth();

  const deliveredOrders = [];

  const { partner, getProfile, upsertProfile } = useAuthStore();

  const [searchParams] = useSearchParams();
  const searchError = searchParams.get("error");


  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDOB] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleDescription, setVehicleDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!isSignedIn) return;

      if (searchError === "MISSING_DETAILS") {
        toast.error("Please fill the missing details");
      }
      const token = await getToken();
      if (!token) return;
      const prof = await getProfile(token);
      if (!prof) return;

      setName(prof.name || "");
      setPhone(prof.phone || "");
      setDOB(prof.dob || "");

      setAddress(prof.address?.address || "");
      setPostalCode(prof.address?.postalCode.toString() || "");
      setCity(prof.address?.city || "");
      setState(prof.address?.state || "");
      setCountry(prof.address?.country || "");

      setVehicleType(prof.vehicle?.vehicleType || "");
      setVehicleNumber(prof.vehicle?.vehicleNumber || "");
      setVehicleDescription("");
    };

    load();
  }, [isSignedIn, searchError]);

  if (!partner) return <div className="p-6">Loading...</div>;

  // ⬇️ Save profile
  const save = useCallback(async () => {
    if (!name || !phone || !vehicleNumber || !vehicleType) {
      toast.error("Please fill required fields!");
      return;
    }
    const token = await getToken();
    if (!token) return;
    try {
      setLoading(true);
      await upsertProfile(token, {
        name,
        dob,
        address,
        postalCode: Number(postalCode),
        city,
        state,
        country,
        vehicleType,
        description: vehicleDescription,
        vehicleNumber,
      });
      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  }, [
    name,
    phone,
    dob,
    address,
    postalCode,
    city,
    state,
    country,
    vehicleType,
    vehicleDescription,
    vehicleNumber,
  ]);

  return (
    <div className="min-h-screen pb-20 px-4 pt-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your account</p>
      </div>

      {/* Profile Card */}
      <div className="glass-card rounded-xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
            {partner.profileImage ? (
              <img
                src={partner.profileImage}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <User className="w-10 h-10 text-primary" />
            )}
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground">
              {partner.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {partner.vehicle?.vehicleType || "No vehicle added"}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="text-sm font-semibold text-foreground">4.8</span>
              <span className="text-sm text-muted-foreground ml-1">
                ({deliveredOrders.length} deliveries)
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Mail className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{partner.email}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{partner.phone}</span>
          </div>
          {partner.address && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">
                {partner.address.address}, {partner.address.city}
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">
              Member since {new Date(partner.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass-card rounded-xl p-4">
          <Award className="w-5 h-5 text-primary mb-1" />
          <p className="text-2xl font-bold">{deliveredOrders.length}</p>
          <p className="text-xs text-muted-foreground">Deliveries</p>
        </div>
        <div className="glass-card rounded-xl p-4">
          <Star className="w-5 h-5 text-primary mb-1" />
          <p className="text-2xl font-bold">4.8</p>
          <p className="text-xs text-muted-foreground">Rating</p>
        </div>
      </div>

      {/* Form Accordion */}
      <Accordion
        type="single"
        collapsible
        className="glass-card rounded-xl mb-6"
      >
        {/* Personal */}
        <AccordionItem value="personal">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-primary" /> Personal Information
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 space-y-4">
            <Input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              disabled
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Input
              type="date"
              placeholder="DOB"
              value={dob}
              onChange={(e) => setDOB(e.target.value)}
            />
          </AccordionContent>
        </AccordionItem>

        {/* Vehicle */}
        <AccordionItem value="vehicle">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Bike className="w-5 h-5 text-primary" /> Vehicle Details
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 space-y-4">
            <Input
              placeholder="Vehicle Type"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            />
            <Input
              placeholder="Vehicle Number"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value)}
            />
            <Input
              placeholder="Vehicle Description"
              value={vehicleDescription}
              onChange={(e) => setVehicleDescription(e.target.value)}
            />
          </AccordionContent>
        </AccordionItem>

        {/* Address */}
        <AccordionItem value="address">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" /> Address
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 space-y-4">
            <Input
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <Input
              placeholder="Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
            />
            <Input
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <Input
              placeholder="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
            <Input
              placeholder="Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Save */}
      <Button className="w-full" disabled={loading} onClick={save}>
        {loading ? "Saving..." : "Save"}
      </Button>

      {/* Logout */}
      <Button
        variant="outline"
        className="w-full border-destructive/30 text-destructive mt-3"
        onClick={() => signOut()}
      >
        <LogOut className="w-4 h-4 mr-2" /> Logout
      </Button>
    </div>
  );
};

export default Profile;
