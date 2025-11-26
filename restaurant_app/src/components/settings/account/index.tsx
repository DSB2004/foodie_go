"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProfileCreate } from "@/hooks/useProfile";
import { Cuisine, FoodType } from "@/types/menu";
import { TagInput } from "@/components/ui/tagInput";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandGroup,
  CommandEmpty,
  CommandItem,
  CommandList,
  CommandInput,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useProfileStore } from "@/store/profile.store";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect } from "react";
import { ImageUploadInput } from "@/components/common/imageUpload";
import { MultiSelect } from "@/components/ui/multiselect";
const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().optional(),
  cuisines: z
    .array(z.nativeEnum(Cuisine), { message: "Cuisines are required" })
    .min(1, "Select at least 1 cuisine"),

  foodTypes: z
    .array(z.nativeEnum(FoodType), {
      message: "Food types are required",
    })
    .min(1, "Select at least 1 food type"),

  keywords: z
    .array(z.string(), {
      message: "Keyword are required",
    })
    .min(1, "Select at least 1 food type"),

  address: z.string().min(3, "Address is required"),
  lat: z.string().min(1, "Latitude required"),
  lon: z.string().min(1, "Longitude required"),
  landmark: z.string().optional(),
  postalCode: z.string().min(4, "Postal code required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  phoneNo: z.string().min(10, "Phone number required"),
  website: z.string().optional(),
  previewImg: z.string().url("Image must be a valid URL."),
  alternativePhoneNo: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;
export default function Account() {
  const { mutateAsync, isPending } = useProfileCreate();
  const { restaurant: data, isLoading, isFetching } = useProfileStore();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    await mutateAsync(values);
  };
  useEffect(() => {
    if (!data?.restaurant) return;

    form.reset({
      name: data.restaurant.name ?? "",
      description: data.restaurant.description ?? "",
      cuisines: (data.restaurant.cuisines as Cuisine[]) ?? [],
      foodTypes: (data.restaurant.foodTypes as FoodType[]) ?? [],
      keywords: (data.restaurant.keywords as string[]) ?? [],
      address: data.restaurant.address?.address ?? "",
      lat: data.restaurant.address?.lat?.toString() ?? "",
      lon: data.restaurant.address?.long?.toString() ?? "",
      landmark: "",
      previewImg: data.restaurant.previewImg,
      postalCode: data.restaurant.address?.postalCode ?? "",
      city: data.restaurant.address?.city ?? "",
      state: data.restaurant.address?.state ?? "",
      phoneNo: data.restaurant.phoneNo ?? "",
      website: data.restaurant.website ?? "",
      alternativePhoneNo: data.restaurant.alternativePhoneNo ?? "",
    });
  }, [data, form]);

  useEffect(() => {
    const hasLat = !!data?.restaurant?.address?.lat;
    const hasLon = !!data?.restaurant?.address?.long;

    if (hasLat && hasLon) return;

    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        form.setValue("lat", pos.coords.latitude.toString());
        form.setValue("lon", pos.coords.longitude.toString());
      },
      (err) => {
        console.warn("Location permission denied", err);
      }
    );
  }, [data, form]);

  const isDisabled = isPending || isFetching || isLoading || !data?.restaurant;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Manage Account Details</CardTitle>
            <CardDescription>
              Update your {`restaurant’s`} basic information, contact details,
              and preferences to keep your profile accurate and up to date.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="previewImg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <ImageUploadInput {...field}></ImageUploadInput>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Restaurant Name</FormLabel>
                  <FormControl>
                    <Input
                      disabled={isDisabled}
                      placeholder="Enter restaurant name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      disabled={isDisabled}
                      placeholder="Short description"
                      className="h-10!"
                      rows={10}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              {/* Cuisine */}
              <FormField
                control={form.control}
                name="cuisines"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cuisine</FormLabel>
                    <FormControl>
                      <MultiSelect
                        value={field.value || []}
                        options={Object.values(Cuisine)}
                        onChange={(val: any) => field.onChange(val)}
                        placeholder="Select cuisines"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Food Type */}
              <FormField
                control={form.control}
                name="foodTypes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Food Types</FormLabel>
                    <FormControl>
                      <MultiSelect
                        value={field.value || []}
                        options={Object.values(FoodType)}
                        onChange={(val: any) => field.onChange(val)}
                        placeholder="Select food types"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Keywords</FormLabel>
                  <FormControl>
                    <TagInput
                      value={field.value || []}
                      onChange={(val: any) => field.onChange(val)}
                      placeholder="Type and press Enter…"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Textarea
                      disabled={isDisabled}
                      placeholder="Street, area, etc."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* City / State / Postal */}
            <div className="grid grid-cols-3 gap-3">
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="City"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="State"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="postalCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Postal Code</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="Postal Code"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Lat / Lon */}
            <div className=" hidden">
              <FormField
                control={form.control}
                name="lat"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Latitude</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="Latitude"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lon"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Longitude</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="Longitude"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Phones */}
            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="phoneNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Phone</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="Phone number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="alternativePhoneNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alternative Phone</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="Optional phone"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Website */}
              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Website</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isDisabled}
                        placeholder="https://example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              className="w-fit px-5! font-bold!"
              disabled={isPending || isDisabled}
            >
              {isPending ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>Save Restaurant Details</>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
