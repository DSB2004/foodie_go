import { OrganisationAPI } from "@/api/organisation.api";
import { NextResponse, NextRequest } from "next/server";
import { ListOrganisationsResponse } from "@/types/organisation";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/sign-in");

  try {
    const res = await OrganisationAPI.get("/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: searchParams,
    });

    const data = res.data as ListOrganisationsResponse;

    return NextResponse.json({ data, message: data.message, success: true });
  } catch (err: any) {
    return NextResponse.json(
      {
        data: null,
        message:
          err.response.data.message || "Failed to load restaurant details",
        success: false,
      },
      { status: 500 }
    );
  }
}

