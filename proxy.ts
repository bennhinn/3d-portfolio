import { NextResponse, type NextRequest } from "next/server";

/* The page exists in two sizes. A phone gets the phone one straight away; the browser checks again once it has loaded. */
export function proxy(request: NextRequest) {
  const phone = /iPhone|iPod|Android.+Mobile|Mobile.+Firefox/i.test(request.headers.get("user-agent") ?? "");
  return NextResponse.rewrite(new URL(phone ? "/phone" : "/desktop", request.url));
}

export const config = { matcher: "/" };
