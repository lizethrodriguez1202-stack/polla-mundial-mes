import { supabase } from '../../../lib/supabaseClient';

export async function GET() {
  const { data, error } = await supabase
    .from('premios')
    .select('*')
    .order('orden', { ascending: true });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json({ premios: data });
}

export async function POST(request) {
  const body = await request.json();
  const { titulo, descripcion, adminPassword } = body;

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'No autorizado' }, { status: 401 });
  }
  if (!titulo) {
    return Response.json({ error: 'Falta el titulo' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('premios')
    .insert({ titulo, descripcion: descripcion || null })
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json({ premio: data[0] });
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const adminPassword = searchParams.get('adminPassword');

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'No autorizado' }, { status: 401 });
  }
  if (!id) {
    return Response.json({ error: 'Falta el id' }, { status: 400 });
  }

  const { error } = await supabase.from('premios').delete().eq('id', id);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true });
}
