export async function POST(req: Request) {
  const { username, password } = await req.json();
  try {
    const res = await fetch("https://apis.ccbp.in/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ status_code: 500, error_msg: "Network error" });
  }
}
