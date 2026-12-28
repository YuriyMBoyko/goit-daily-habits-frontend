import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { nodeServer } from "@/app/api/api";
import { isAxiosError } from "axios";
import { logErrorResponse } from "@/app/api/_utils/utils";

type RouteProps = {
  params: Promise<{ articleId: string }>;
};

export async function POST(request: Request, { params }: RouteProps) {
  const { articleId } = await params;

  try {
    const cookieStore = await cookies();

    const res = await nodeServer.post(
      `/users/me/saved-articles/${articleId}`,
      null,
      {
        headers: {
          Cookie: cookieStore.toString(),
        },
      },
    );

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);
      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.response?.status ?? 500 },
      );
    }
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request, { params }: RouteProps) {
  const { articleId } = await params;

  try {
    const cookieStore = await cookies();

    const res = await nodeServer.delete(
      `/users/me/saved-articles/${articleId}`,
      {
        headers: {
          Cookie: cookieStore.toString(),
        },
      },
    );

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);
      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.response?.status ?? 500 },
      );
    }
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
