import React, { SetStateAction, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Calendar, Edit, Globe, Loader2, Phone, Utensils } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { editRestaurant } from "@/actions/restaurant";
import { useParams } from "next/navigation";
export type Restaurant = {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  cuisine: string;
  foodType: string;
  phoneNo: string;
  website: string | null;
  alternativePhoneNo: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  isKycVerified: boolean;
  kycDocumentType: string | null;
  kycDocumentUrl: string | null;
  kycSubmittedAt: string | null;
  kycVerifiedAt: string | null;
  BankName: string | null;
  IFSC_code: string | null;
  account_number: string | null;
};

interface RestaurantCardProps {
  restaurant: Restaurant;
  setError: (value: React.SetStateAction<string>) => void;
  setSubmitting: (value: React.SetStateAction<boolean>) => void;
  submitting: boolean;
  loadRestaurantData: () => void;
  role: "MANAGER" | "WORKER" | "ADMIN";
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  setError,
  setSubmitting,
  submitting,
  loadRestaurantData,
  role,
}) => {
  const params = useParams();
  const restaurantId = params.id as string;
  const [editRestaurantForm, setEditRestaurantForm] = useState({
    name: "",
    description: "",
    phoneNo: "",
    alternativePhoneNo: "",
    website: "",
  });
  const [showEditRestaurantDialog, setShowEditRestaurantDialog] =
    useState(false);

  const handleEditRestaurant = () => {
    if (!restaurant) return;
    if (role != "ADMIN") {
      setError("You don't have permission to edit this restaurant.");
      return;
    }
    setEditRestaurantForm({
      name: restaurant.name,
      description: restaurant.description,
      phoneNo: restaurant.phoneNo,
      alternativePhoneNo: restaurant.alternativePhoneNo || "",
      website: restaurant.website || "",
    });
    setShowEditRestaurantDialog(true);
  };
  const handleUpdateRestaurant = async () => {
    if (!editRestaurantForm.name || !editRestaurantForm.phoneNo) {
      setError("Name and phone number are required");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const payload = {
        ...editRestaurantForm,
        alternativePhoneNo: editRestaurantForm.alternativePhoneNo || undefined,
        website: editRestaurantForm.website || undefined,
      };

      console.log("Update Restaurant Payload:", payload);
      await editRestaurant(
        restaurantId,
        payload.name,
        payload.description,
        payload.phoneNo,
        payload.alternativePhoneNo,
        payload.website
      );

      setShowEditRestaurantDialog(false);
      alert("Restaurant updated successfully!");
      loadRestaurantData();
    } catch (err: any) {
      setError(err.message || "Failed to update restaurant");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div>
      <Card className="border-yellow-200">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-yellow-700">
              Restaurant Information
            </CardTitle>
            {role == "ADMIN" && (
              <Button
                onClick={handleEditRestaurant}
                variant="outline"
                size="sm"
                className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Utensils className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">Cuisine</p>
                <p className="font-medium">{restaurant.cuisine}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Utensils className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">Food Type</p>
                <p className="font-medium">{restaurant.foodType}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-medium">{restaurant.phoneNo}</p>
              </div>
            </div>
            {restaurant.alternativePhoneNo && (
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Alternative Phone</p>
                  <p className="font-medium">{restaurant.alternativePhoneNo}</p>
                </div>
              </div>
            )}
            {restaurant.website && (
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Website</p>
                  <a
                    href={restaurant.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="font-medium">
                  {new Date(restaurant.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>{" "}
      <Dialog
        open={showEditRestaurantDialog}
        onOpenChange={setShowEditRestaurantDialog}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Restaurant Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Restaurant Name *
              </label>
              <input
                type="text"
                value={editRestaurantForm.name}
                onChange={(e) =>
                  setEditRestaurantForm({
                    ...editRestaurantForm,
                    name: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Restaurant Name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description *
              </label>
              <textarea
                value={editRestaurantForm.description}
                onChange={(e) =>
                  setEditRestaurantForm({
                    ...editRestaurantForm,
                    description: e.target.value,
                  })
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Restaurant description..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={editRestaurantForm.phoneNo}
                  onChange={(e) =>
                    setEditRestaurantForm({
                      ...editRestaurantForm,
                      phoneNo: e.target.value,
                    })
                  }
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="98XXXXXXXXX"
                  maxLength={10}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Alternative Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={editRestaurantForm.alternativePhoneNo}
                  onChange={(e) =>
                    setEditRestaurantForm({
                      ...editRestaurantForm,
                      alternativePhoneNo: e.target.value,
                    })
                  }
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="98XXXXXXXXX"
                  maxLength={10}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Website</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  value={editRestaurantForm.website}
                  onChange={(e) =>
                    setEditRestaurantForm({
                      ...editRestaurantForm,
                      website: e.target.value,
                    })
                  }
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowEditRestaurantDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpdateRestaurant}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Restaurant"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RestaurantCard;
