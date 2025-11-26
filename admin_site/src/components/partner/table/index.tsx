"use client";

import {
  Table as TableWrapper,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pagination } from "@/components/common/pagination";
import { Badge } from "@/components/ui/badge";
import { Ellipsis } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Disable } from "./disable";
import Loading from "./loading";
import { usePartnerStore } from "@/store/partner.store";
export default function Table() {
  const { data, isLoading, isFetching } = usePartnerStore();
  return (
    <>
      <TableWrapper>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead className="">Status</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isFetching || isLoading || !data ? (
            <>
              <Loading></Loading>
              <Loading></Loading>
              <Loading></Loading>
            </>
          ) : (
            <>
              {data?.partners.map((org) => (
                <TableRow key={org.id}>
                  <TableCell className="font-medium truncate max-w-[150px]">
                    {org.clerkId}
                  </TableCell>
                  <TableCell>{org.name}</TableCell>
                  <TableCell>{org.email}</TableCell>
                  <TableCell>{org.phone}</TableCell>
                  <TableCell className="">
                    {org.isDisabled ? (
                      <Badge variant={"destructive"}>Disabled</Badge>
                    ) : (
                      <Badge>Active</Badge>
                    )}
                  </TableCell>
                  <TableCell className="flex justify-center items-center">
                    <Disable {...org}></Disable>
                  </TableCell>
                </TableRow>
              ))}
            </>
          )}
        </TableBody>
      </TableWrapper>
      {isFetching || isLoading || !data ? (
        <></>
      ) : (
        <>
          <Pagination {...data}></Pagination>
        </>
      )}
    </>
  );
}
