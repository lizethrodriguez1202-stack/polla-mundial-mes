export async function POST(request) {
  const body = await request.json();
  const { adminPassword } = body;

  if (adminPassword === process.env.ADMIN_PASSWORD) {
    return Response.json({ ok: true });
  }
  return Response.json({ error: 'No autorizado' }, { status: 401 });
}
