import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Phone, MapPin, Trash2, Edit2, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/authStore";
import { useAuth } from "@clerk/clerk-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AddAddressModal } from "@/components/addAddress";

export default function Profile() {
  const { user, getProfile, updateProfile } = useAuthStore();
  const { getToken } = useAuth();
  const navigate = useNavigate();

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Local form states
  const [name, setName] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [originalName, setOriginalName] = useState("");
  const [originalPhoneNo, setOriginalPhoneNo] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const token = await getToken();
        if (!token) {
          toast.error("Session expired. Please log in again.");
          navigate("/auth");
          return;
        }

        // If user already exists in state, use it
        if (user?.name) {
          setName(user.name || "");
          setPhoneNo(user.phone || "");
          setOriginalName(user.name || "");
          setOriginalPhoneNo(user.phone || "");
          return;
        }

        const fetchedUser = await getProfile(token);
        if (!fetchedUser) {
          toast.error("Unable to load profile. Please try again.");
        } else {
          setName(fetchedUser.name || "");
          setPhoneNo(fetchedUser.phone || "");
          setOriginalName(fetchedUser.name || "");
          setOriginalPhoneNo(fetchedUser.phone || "");
        }
      } catch (error) {
        console.error("Error loading profile:", error);
        toast.error("Something went wrong while loading your profile.");
      }
    };

    loadProfile();
  }, [getToken, getProfile, navigate, user?.name]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    // Revert to original values
    setName(originalName);
    setPhoneNo(originalPhoneNo);
    setIsEditing(false);
  };

  const handleSave = async () => {
    try {
      if (!name.trim()) {
        toast.error("Name cannot be empty.");
        return;
      }

      setIsSaving(true);
      const token = await getToken();
      if (!token) {
        toast.error("Please log in again.");
        return;
      }

      const updated = await updateProfile(token, name, phoneNo);
      console.log(updated);
      // if (updated) {
        setOriginalName(name);
        setOriginalPhoneNo(phoneNo);
        setIsEditing(false);
        toast.success("Profile updated successfully.");
      // }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!user || !originalName) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            Loading profile...
          </div>
        </div>
      </div>
    );
  }

  const defaultAddress = user.addresses.find((addr) => addr.isDefault);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-card rounded-2xl p-8 border shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold">My Profile</h1>
            </div>

            {/* Profile Picture */}
            <div className="flex flex-col items-center mb-8">
              <div className="h-24 w-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold mb-4 overflow-hidden border">
                {user.profileImg ? (
                  <img
                    src={user.profileImg}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>{user.name.charAt(0).toUpperCase()}</span>
                )}
              </div>
            </div>

            {/* Editable Fields */}
            <div className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    value={name}
                    className="pl-10"
                    disabled={!isEditing}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={phoneNo}
                    className="pl-10"
                    disabled={!isEditing}
                    onChange={(e) => setPhoneNo(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              {!isEditing ? (
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleEdit}
                  variant="default"
                >
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handleSave}
                    disabled={isSaving}
                    variant="default"
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handleCancel}
                    variant="outline"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </>
              )}
            </div>

            {/* Addresses */}
            <div className="mt-10 border-t pt-6">
              <div className="w-full justify-between flex-row flex mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Saved Addresses
                </h2>
                <div>
                  <AddAddressModal />
                </div>
              </div>

              {user.addresses.length === 0 ? (
                <p className="text-muted-foreground">No saved addresses yet.</p>
              ) : (
                <div className="space-y-4">
                  {/* Default Address */}
                  {defaultAddress && (
                    <div className="p-4 rounded-xl border bg-muted/30 shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-foreground">
                            {defaultAddress.label}{" "}
                            <span className="text-xs text-primary ml-2">
                              (Default)
                            </span>
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {defaultAddress.address}, {defaultAddress.city},{" "}
                            {defaultAddress.state} - {defaultAddress.postalCode}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Other Addresses */}
                  {user.addresses
                    .filter((addr) => !addr.isDefault)
                    .map((addr) => (
                      <div
                        key={addr.id}
                        className="p-4 rounded-xl border bg-card shadow-sm flex justify-between items-start"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            {addr.label}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {addr.address}, {addr.city}, {addr.state} -{" "}
                            {addr.postalCode}
                          </p>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive/80"
                          onClick={async () => {
                            try {
                              const token = await getToken();
                              if (!token) {
                                toast.error("Please log in again.");
                                return;
                              }

                              await useAuthStore
                                .getState()
                                .deleteAddress(token, addr.id);

                              useAuthStore.setState((prev) => ({
                                user: {
                                  ...prev.user!,
                                  addresses: prev.user!.addresses.filter(
                                    (a) => a.id !== addr.id
                                  ),
                                },
                              }));

                              toast.success("Address deleted successfully.");
                            } catch (error) {
                              console.error("Failed to delete address:", error);
                              toast.error(
                                "Failed to delete address. Please try again."
                              );
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
