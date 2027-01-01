import { NextRequest, NextResponse } from 'next/server';
import { cookies } from "next/headers";
import { parseSetCookie } from "cookie";
import { isAxiosError } from 'axios';
import { nodeServer } from '../../api';
import { logErrorResponse } from '../../_utils/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const nodeResponse = await nodeServer.post('/auth/login', body);

    const cookieStore = await cookies();
//    const response = NextResponse.json(nodeResponse.data, { status: nodeResponse.status });
    const setCookie = nodeResponse.headers['set-cookie'];

    if (setCookie) {
      const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];
      for (const cookieStr of cookieArray) {
        const parsed = parseSetCookie(cookieStr);

        if (parsed.value) {
          cookieStore.set(parsed.name, parsed.value, parsed);
        }
      }
/*
      cookieArray.forEach((cookieStr) => {
        response.headers.append('Set-Cookie', cookieStr);
      });
*/
      return NextResponse.json(nodeResponse.data, { status: nodeResponse.status });
    }

    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//    return response;
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse({ message: `status = ${error.status}: ${error.response?.data}`});
      return NextResponse.json(
        {
          message:
            error.message||
            error.response?.data?.message ||
            error.response?.data?.error ||
            'Невірна електронна пошта або пароль',
        },
        { status: error.response?.status || 500 }
      );
    }
    logErrorResponse({ message: `Something went wrong: ${(error as Error).message}` });
    return NextResponse.json(
      { message: 'Внутрішня помилка сервера' },
      { status: 500 }
    );
  }
}
