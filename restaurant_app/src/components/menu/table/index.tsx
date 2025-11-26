"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Ellipsis } from "lucide-react";
import { Pagination } from "@/components/common/pagination";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { useMenuStore } from "@/store/menu.store";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

import EditDish from "../edit";
import Loading from "./loading";
import { ToggleAvailability } from "../availability";
import { DeleteDish } from "../delete";
import Image from "next/image";

export default function MenuTable() {
  const { data, isLoading, isFetching } = useMenuStore();

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Available</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading || isFetching || !data || !data.dishes ? (
            <>
              <Loading />
              <Loading />
              <Loading />
            </>
          ) : (
            <>
              {data.dishes.map((dish) => (
                <TableRow key={dish.id}>
                  <TableCell className="flex gap-2 items-center">
                    <Image
                      src={
                        dish.previewImg ??
                        "https://imgs.search.brave.com/VHMy7JN3e4-Z2u6Yxs5j_k_QvnzSb6oCOCz2V8PTc-Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdj/ZG4uc3RhYmxlZGlm/ZnVzaW9ud2ViLmNv/bS8yMDI0LzEwLzE0/L2I0Njc2ZGQ4LTZm/ZWYtNGRmOS05YTRj/LTVkMWM3MjE1NWI0/MC5qcGc"
                      }
                      alt={dish.name}
                      width={100}
                      height={109}
                      className="w-10 h-10 rounded-full"
                    ></Image>
                    <span className="font-medium"></span>
                    {dish.name}
                  </TableCell>

                  <TableCell>
                    {dish.foodType.toLowerCase() === "veg" ? (
                      <Badge>Veg</Badge>
                    ) : (
                      <Badge variant="destructive">Non Veg</Badge>
                    )}
                  </TableCell>
                  <TableCell>{dish.category}</TableCell>

                  <TableCell>{dish.price}</TableCell>

                  <TableCell>
                    {dish.isAvailable ? (
                      <Badge>Available</Badge>
                    ) : (
                      <Badge variant="destructive">Not Available</Badge>
                    )}
                  </TableCell>

                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="cursor-pointer">
                        <Ellipsis />
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="w-40 space-y-1"
                      >
                        <EditDish data={dish} />

                        <ToggleAvailability dish={dish} />

                        <DeleteDish dish={dish} />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </>
          )}
        </TableBody>
      </Table>

      {!isLoading && !isFetching && data && <Pagination {...data} />}
    </>
  );
}
