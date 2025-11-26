"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Pagination } from "@/components/common/pagination";

import { Badge } from "@/components/ui/badge";
import Loading from "./loading";

import { useOrdersStore } from "@/store/order.store";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function OrderTable() {
  const { data, isLoading, isFetching } = useOrdersStore();
  const router = useRouter();

  const formatDateTime = (d: string) => {
    const date = new Date(d);

    const day = date.getDate();
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";

    const formatted =
      date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }) + ` ${suffix}`;

    return formatted.replace(
      /(\w+)\s(\d+),/,
      (_, month, dayNum) => `${month} ${dayNum}${suffix},`
    );
  };
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Request ID</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>View</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading || isFetching || !data || !data.orders ? (
            <>
              <Loading />
              <Loading />
              <Loading />
            </>
          ) : (
            <>
              {data.orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="flex gap-2 items-center w-64">
                    {order.requestId}
                  </TableCell>

                  <TableCell>
                    <Badge className="capitalize!" variant={"outline"}>
                      {order.status.split("_").join(" ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {formatDateTime(order.createdAt.toString())}
                  </TableCell>

                  <TableCell>
                    <Button
                      size={"sm"}
                      variant={"secondary"}
                      onClick={() => router.push(`/orders/${order.requestId}`)}
                    >
                      View More
                    </Button>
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
