interface TurnstileRequestBody {
  token: string;
}

interface TurnstileResponse {
  success: boolean;
  "error-codes"?: string[];
}

export async function verifyTurnstile(
  request: Request, 
  env: Env): Promise<Response> {
  try {
    const { token } = (await request.json()) as TurnstileRequestBody;
    const ip = request.headers.get("CF-Connecting-IP");

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: ip,
        }),
      }
    );

    const result = (await response.json()) as TurnstileResponse;

    if (result.success) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
      });
    }

    return new Response(JSON.stringify(result), {
      status: 400,
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false }), {
      status: 500,
    });
  }
}