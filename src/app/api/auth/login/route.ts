import { NextRequest, NextResponse } from 'next/server';
import { isAxiosError } from 'axios';
import { nodeServer } from '../../api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const apiRes = await nodeServer.post('/auth/login', body);

    const response = NextResponse.json(apiRes.data, { status: apiRes.status });
    const setCookie = apiRes.headers['set-cookie'];

    if (setCookie) {
      const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];
      cookieArray.forEach((cookieStr) => {
        response.headers.append('Set-Cookie', cookieStr);
      });
    }

    return response;
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        {
          message:
            error.response?.data?.message ||
            error.response?.data?.error ||
            'Невірна електронна пошта або пароль',
        },
        { status: error.response?.status || 500 }
      );
    }

    return NextResponse.json(
      { message: 'Внутрішня помилка сервера' },
      { status: 500 }
    );
  }
}
