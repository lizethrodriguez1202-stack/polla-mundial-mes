import { supabase } from '../../../lib/supabaseClient';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userName = searchParams.get('user');

  if (!userName) {
    return Response.json({ error: 'Falta el nombre de usuario' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('predictions')
    .select('*')
    .eq('user_name', userName);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json({ predictions: data });
}

export async function POST(request) {
  const body = await request.json();
  const { userName, matchId, golesLocal, golesVisita } = body;

  if (!userName || !matchId) {
    return Response.json({ error: 'Faltan datos' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('predictions')
    .upsert(
      {
        user_name: userName,
        match_id: matchId,
        goles_local: golesLocal === '' || golesLocal === null ? null : Number(golesLocal),
        goles_visita: golesVisita === '' || golesVisita === null ? null : Number(golesVisita),
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_name,match_id' }
    )
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json({ prediction: data[0] });
}
