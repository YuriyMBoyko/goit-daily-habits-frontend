import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { isAxiosError } from 'axios';
import { nodeServer } from '../../api';
import { logErrorResponse } from '../../_utils/utils';

type RouteContext = {
  params: Promise<{ userId: string }>;
};

export async function GET(req: NextRequest, { params }: RouteContext) {
  try {
    const cookieStore = await cookies();

    const { userId } = await params;
    const { searchParams } = req.nextUrl;

    const query: Record<string, string> = {};
    const page = searchParams.get('page');
    const perPage = searchParams.get('perPage');

    if (page) query.page = page;
    if (perPage) query.perPage = perPage;

    const res = await nodeServer.get(`/users/${userId}`, { 
      params: query,
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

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
      { error: 'Internal Server Error' },
      { status: 500 },
    );
  }
}
