import { NextRequest, NextResponse } from 'next/server';
import { isAxiosError } from 'axios';
import { nodeServer } from '../api';
import { logErrorResponse } from '../_utils/utils';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;

    const query: Record<string, string> = {};
    const page = searchParams.get('page');
    const perPage = searchParams.get('perPage');
    const category = searchParams.get('category');
    const type = searchParams.get('type');

    if (page) query.page = page;
    if (perPage) query.perPage = perPage;
    if (category) query.category = category;
    if (type) query.type = type;

    const res = await nodeServer.get('/articles', { params: query });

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
