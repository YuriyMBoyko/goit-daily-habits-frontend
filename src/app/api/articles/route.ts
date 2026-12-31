import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { isAxiosError } from 'axios';
import { nodeServer } from '../api';
import { logErrorResponse } from '../_utils/utils';
import { ARTICLES_PER_PAGE_MIN } from '@/consts/consts';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    const searchParams = request.nextUrl.searchParams;

    const rawPerPage = searchParams.get('perPage');
    const parsed = rawPerPage && (rawPerPage.trim() !== '') ? Number(rawPerPage) : NaN;
    const perPage = !Number.isNaN(parsed)
      ? Math.max(Number(parsed), ARTICLES_PER_PAGE_MIN)
      : undefined;

    const res = await nodeServer('/articles', {
      params: {
        page: searchParams.get('page') || undefined,
        perPage: perPage,
        category: searchParams.get('category') || undefined,
        type: (searchParams.get('type') === 'popular') ? 'popular' : undefined,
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