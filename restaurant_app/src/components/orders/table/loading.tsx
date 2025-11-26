import React from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
export default function Loading() {
  return (
    <>
      <TableRow>
        <TableCell className="font-medium">
          <Skeleton className="h-3 w-14"></Skeleton>
        </TableCell>
        <TableCell>
          <Skeleton className="h-3 w-14"></Skeleton>
        </TableCell>
        <TableCell>
          <Skeleton className="h-3 w-14"></Skeleton>
        </TableCell>
        <TableCell>
          <Skeleton className="h-3 w-14"></Skeleton>
        </TableCell>
      </TableRow>
    </>
  );
}
