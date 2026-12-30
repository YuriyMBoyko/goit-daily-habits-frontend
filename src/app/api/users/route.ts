import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { isAxiosError } from 'axios';
import { nodeServer } from '../api';
import { logErrorResponse } from '../_utils/utils';
import { USERS_PER_PAGE, USERS_PER_PAGE_MIN } from '@/consts/consts';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    const search = request.nextUrl.searchParams.get('search') ?? '';
    const page = Math.max(1, Number(request.nextUrl.searchParams.get('page') ?? 1));
    const perPage = Math.max(USERS_PER_PAGE_MIN, Number(request.nextUrl.searchParams.get('perPage') ?? USERS_PER_PAGE));

    const res = await nodeServer('/users', {
      params: {
        ...(search !== '' && { search }),
        page,
        perPage,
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