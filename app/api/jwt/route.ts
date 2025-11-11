import { NextResponse } from "next/server"; 

export async function POST() {
  const JWT = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      "password": process.env.OPENAI_PASSWORD,
    })
  })
  const { token } = await JWT.json()

  return NextResponse.json({ token });
}

export const dynamic = "force-dynamic";