"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Ellipsis } from "lucide-react";
import { Pagination } from "@/components/common/pagination";

import { Badge } from "@/components/ui/badge";
import { ToggleAvailability } from "../availability";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

import Loading from "./loading";
import EditUser from "../edit";
import { DeleteUser } from "../delete";
import { useUsersStore } from "@/store/users.store";

export default function UsersTable() {
  const { data, isLoading, isFetching } = useUsersStore();

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Is Suspended</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading || isFetching || !data ? (
            <>
              <Loading />
              <Loading />
              <Loading />
            </>
          ) : (
            <>
              {data.users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="font-medium">{user.email}</TableCell>
                  <TableCell className="capitalize">
                    {user.role.split(":")[1]}
                  </TableCell>
                  <TableCell>
                    {!user.isSuspended ? (
                      <Badge>Available</Badge>
                    ) : (
                      <Badge variant="destructive">Suspended</Badge>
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
                        <EditUser data={user}></EditUser>
                        <ToggleAvailability user={user}></ToggleAvailability>
                        <DeleteUser data={user}></DeleteUser>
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
