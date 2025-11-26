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
import { useOrganisationsStore } from "@/store/organisations.store";
export default function Table() {
  const { data, isLoading, isFetching } = useOrganisationsStore();
  return (
    <>
      <TableWrapper>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Org ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Slug</TableHead>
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
              {data?.organisations.map((org) => (
                <TableRow key={org.id}>
                  <TableCell className="font-medium truncate max-w-[150px]">
                    {org.orgId}
                  </TableCell>
                  <TableCell>{org.name}</TableCell>
                  <TableCell>{org.slug}</TableCell>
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
