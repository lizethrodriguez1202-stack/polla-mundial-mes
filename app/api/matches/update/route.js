import { supabase } from '../../../../lib/supabaseClient';

export async function PATCH(request) {
  const body = await request.json();
  const { id, golesLocal, golesVisita, adminPassword } = body;

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'No autorizado' }, { status: 401 });
  }

  if (!id) {
    return Response.json({ error: 'Falta el id del partido' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('matches')
    .update({
      goles_local: golesLocal === '' || golesLocal === null ? null : Number(golesLocal),
      goles_visita: golesVisita === '' || golesVisita === null ? null : Number(golesVisita),
    })
    .eq('id', id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json({ match: data[0] });
}
