import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { isAxiosError } from 'axios';
import { nodeServer } from '../api';
import { logErrorResponse } from '../_utils/utils';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    const searchParams = request.nextUrl.searchParams;

    const isPopular = String(searchParams.get('type') ?? '') === 'popular';

    const res = await nodeServer('/articles', {
      params: {
        page: searchParams.get('page') || undefined,
        perPage: searchParams.get('perPage') || undefined,
        category: searchParams.get('category') || undefined,
        ...(isPopular && {type: 'popular'}),
      },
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
        { status: error.status }
      );
    }
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}