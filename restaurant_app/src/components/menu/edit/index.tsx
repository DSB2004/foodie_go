"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { ImageUploadInput } from "@/components/common/imageUpload";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { category } from "@/constants";
import { Dish } from "@/types/menu";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateDish } from "@/hooks/useMenu";
import { Loader2 } from "lucide-react";
const formSchema = z.object({
  name: z.string().min(1, "Name is required."),
  description: z.string().optional(),
  previewImg: z.string().url("Image must be a valid URL."),
  price: z.number({ message: "Price must be a number." }),
  foodType: z.enum(["VEG", "NON_VEG", "VEGAN"]),
  category: z.enum(category),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditDish({ data }: { data: Dish }) {
  const { mutateAsync, isPending } = useUpdateDish();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...data,
      description: data.description ?? "",
      previewImg: data.previewImg ?? "",
    },
  });

  const onSubmit = (values: FormValues) => {
    mutateAsync({ ...values, dishId: data.id });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className="cursor-pointer"
        >
          Edit Dish
        </DropdownMenuItem>
      </DialogTrigger>

      <DialogContent className="max-w-full sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Dish</DialogTitle>
          <DialogDescription>
            Add a new dish to your restaurant menu.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dish Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Paneer Butter Masala"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={10}
                      className="h-24"
                      placeholder="Short description..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (₹)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="e.g., 250"
                      {...field}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="foodType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Food Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full!">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="w-full!">
                      <SelectItem value="VEG">Veg</SelectItem>
                      <SelectItem value="NON_VEG">Non-Veg</SelectItem>
                      <SelectItem value="VEGAN">Vegan</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full! capitalize">
                        <SelectValue
                          placeholder="Select category"
                          className="capitalize"
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="w-full!">
                      {category.map((c) => (
                        <SelectItem key={c} value={c} className="capitalize">
                          {c.replace("_", " ").toWellFormed()}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              {isPending ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>Edit Dish</>
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
