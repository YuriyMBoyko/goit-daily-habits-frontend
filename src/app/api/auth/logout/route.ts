import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";
import { nodeServer } from "../../api";
import { logErrorResponse } from '../../_utils/utils';

export async function POST() {
  try {
    const cookieStore = await cookies();

    const accessToken = cookieStore.get('accessToken')?.value;
    const refreshToken = cookieStore.get('refreshToken')?.value;

    await nodeServer.post('/auth/logout', null, {
      headers: {
        Cookie: `accessToken=${accessToken}; refreshToken=${refreshToken}`,
      },
    });

    cookieStore.delete('accessToken');
    cookieStore.delete('refreshToken');

    return NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse({ message: `status = ${error.status}: ${error.response?.data}`});
      return NextResponse.json(
        { 
          message:
            error.message||
            error.response?.data?.message ||
            error.response?.data?.error ||
            'Помилка виходу',
        },
        { status: error.response?.status || 500 }
      );
    }
    logErrorResponse({ message: `Something went wrong: ${(error as Error).message}` });
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
