const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const backendUrl = new URL("/greet", BACKEND_URL);

  const name = requestUrl.searchParams.get("name");
  if (name !== null) {
    backendUrl.searchParams.set("name", name);
  }

  try {
    const response = await fetch(backendUrl, {
      headers: {
        Accept: "application/json",
      },
    });

    const body = await response.text();

    return new Response(body, {
      status: response.status,
      headers: {
        "content-type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return Response.json(
      { message: "Unable to reach backend" },
      { status: 502 },
    );
  }
}
