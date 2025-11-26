"use client";
import { createRestaurant } from "@/actions/restaurant";
import {
  AlertCircle,
  Building2,
  Check,
  FileText,
  Loader2,
  MapPin,
  Phone,
  Globe,
  Crosshair,
} from "lucide-react";
import React, { useState } from "react";

const Page = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    cuisine: "ITALIAN",
    foodType: "VEG",
    address: "",
    lat: "",
    lon: "",
    postalCode: "",
    city: "",
    state: "",
    phoneNo: "",
    // Optional fields
    landmarks: "",
    website: "",
    alternatePhoneNo: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);

  const cuisineTypes = [
    "ITALIAN",
    "CHINESE",
    "INDIAN",
    "MEXICAN",
    "JAPANESE",
    "THAI",
    "AMERICAN",
    "FRENCH",
    "MEDITERRANEAN",
    "KOREAN",
    "VIETNAMESE",
    "SPANISH",
    "GREEK",
    "TURKISH",
    "BRAZILIAN",
    "ARGENTINIAN",
    "CARIBBEAN",
    "LEBANESE",
    "ETHIOPIAN",
    "RUSSIAN",
    "GERMAN",
    "PERSIAN",
    "SUSHI",
    "FAST_FOOD",
    "SEAFOOD",
    "DESSERTS",
    "STREET_FOOD",
    "VEGETARIAN",
    "VEGAN",
  ];
  const foodTypes = ["VEG", "NON_VEG", "VEGAN"];

  const requiredFields = [
    "name",
    "description",
    "cuisine",
    "foodType",
    "address",
    "lat",
    "lon",
    "postalCode",
    "city",
    "state",
    "phoneNo",
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setGettingLocation(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          lat: position.coords.latitude.toString(),
          lon: position.coords.longitude.toString(),
        }));
        setGettingLocation(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      },
      (error) => {
        setGettingLocation(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError(
              "Location permission denied. Please enable location access."
            );
            break;
          case error.POSITION_UNAVAILABLE:
            setError("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            setError("Location request timed out.");
            break;
          default:
            setError("An unknown error occurred while getting location.");
        }
      }
    );
  };

  const validateForm = () => {
    // Check all required fields are filled
    for (const field of requiredFields) {
      if (
        !formData[field as keyof typeof formData] ||
        formData[field as keyof typeof formData].toString().trim() === ""
      ) {
        setError(`Please fill in the required field: ${field}`);
        return false;
      }
    }

    // Validate phone number
    if (!/^\d{10}$/.test(formData.phoneNo)) {
      setError("Phone number must be 10 digits");
      return false;
    }

    // Validate alternate phone if provided
    if (
      formData.alternatePhoneNo &&
      !/^\d{10}$/.test(formData.alternatePhoneNo)
    ) {
      setError("Alternate phone number must be 10 digits");
      return false;
    }

    // Validate website URL if provided
    if (formData.website && formData.website.trim() !== "") {
      try {
        new URL(formData.website);
      } catch {
        setError(
          "Please enter a valid website URL (e.g., https://example.com)"
        );
        return false;
      }
    }

    // Validate coordinates
    const lat = parseFloat(formData.lat);
    const lon = parseFloat(formData.lon);

    if (isNaN(lat) || isNaN(lon)) {
      setError("Please enter valid latitude and longitude values");
      return false;
    }

    if (lat < -90 || lat > 90) {
      setError("Latitude must be between -90 and 90");
      return false;
    }

    if (lon < -180 || lon > 180) {
      setError("Longitude must be between -180 and 180");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess(false);

    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }

    setLoading(true);

    try {
      const submitData = {
        name: formData.name,
        description: formData.description,
        cuisine: formData.cuisine,
        foodType: formData.foodType,
        address: formData.address,
        lat: parseFloat(formData.lat),
        lon: parseFloat(formData.lon),
        postalCode: formData.postalCode,
        city: formData.city,
        state: formData.state,
        phoneNo: formData.phoneNo,
        // Only include optional fields if they have values
        ...(formData.landmarks && { landmarks: formData.landmarks }),
        ...(formData.website && { website: formData.website }),
        ...(formData.alternatePhoneNo && {
          alternatePhoneNo: formData.alternatePhoneNo,
        }),
      };

      console.log("Submitting:", submitData);
      // await createRestaurantAction(submitData, token);
      await createRestaurant(submitData);
      setSuccess(true);
      setFormData({
        name: "",
        description: "",
        cuisine: "ITALIAN",
        foodType: "VEG",
        address: "",
        lat: "",
        lon: "",
        postalCode: "",
        city: "",
        state: "",
        phoneNo: "",
        landmarks: "",
        website: "",
        alternatePhoneNo: "",
      });
    } catch (err) {
      setError("Failed to create restaurant. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Create Restaurant
              </h1>
              <p className="text-gray-600 mt-2">
                Add a new restaurant to the platform
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-800">
                {gettingLocation
                  ? "Location captured successfully!"
                  : "Restaurant created successfully!"}
              </p>
            </div>
          )}

          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Restaurant Name *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="La Bella Italia"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phoneNo"
                    value={formData.phoneNo}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="98XXXXXXXXX"
                    maxLength={10}
                  />
                </div>
              </div>
            </div>

            {/* Optional: Alternate Phone and Website */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Alternate Phone Number{" "}
                  <span className="text-gray-400 text-xs">(Optional)</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="alternatePhoneNo"
                    value={formData.alternatePhoneNo}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="98XXXXXXXXX"
                    maxLength={10}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Website{" "}
                  <span className="text-gray-400 text-xs">(Optional)</span>
                </label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="https://example.com"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Authentic Italian cuisine with a modern twist..."
                />
              </div>
            </div>

            {/* Optional: Landmarks */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nearby Landmarks{" "}
                <span className="text-gray-400 text-xs">(Optional)</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  name="landmarks"
                  value={formData.landmarks}
                  onChange={handleChange}
                  rows={2}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Near Metro Station, Next to Shopping Mall..."
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cuisine Type *
                </label>
                <select
                  name="cuisine"
                  value={formData.cuisine}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {cuisineTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Food Type *
                </label>
                <select
                  name="foodType"
                  value={formData.foodType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {foodTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="123 Main Street"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="New Delhi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Delhi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Postal Code *
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="110059"
                />
              </div>
            </div>

            {/* Location Coordinates with Current Location Option */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  Location Coordinates *
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useCurrentLocation}
                    onChange={(e) => {
                      setUseCurrentLocation(e.target.checked);
                      if (e.target.checked) {
                        getCurrentLocation();
                      }
                    }}
                    className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">
                    Use current location
                  </span>
                </label>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="lat"
                    value={formData.lat}
                    onChange={handleChange}
                    disabled={useCurrentLocation && gettingLocation}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100"
                    placeholder="28.6139"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="lon"
                    value={formData.lon}
                    onChange={handleChange}
                    disabled={useCurrentLocation && gettingLocation}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100"
                    placeholder="77.2090"
                  />
                </div>
              </div>

              {useCurrentLocation &&
                !gettingLocation &&
                formData.lat &&
                formData.lon && (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Crosshair className="w-4 h-4" />
                    <span>
                      Location captured: {Number(formData.lat ?? 0).toFixed(3)},{" "}
                      {Number(formData.lon ?? 0).toFixed(3)}
                    </span>
                  </div>
                )}
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading || gettingLocation}
              className="w-full bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating Restaurant...
                </>
              ) : gettingLocation ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Getting Location...
                </>
              ) : (
                "Create Restaurant"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
