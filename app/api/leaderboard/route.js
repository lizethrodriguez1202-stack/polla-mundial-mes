import { supabase } from '../../../lib/supabaseClient';

function pointsFor(pred, match) {
  if (match.goles_local === null || match.goles_local === undefined) return 0;
  if (pred.goles_local === null || pred.goles_local === undefined) return 0;
  if (pred.goles_visita === null || pred.goles_visita === undefined) return 0;

  const realGL = match.goles_local;
  const realGV = match.goles_visita;
  const predGL = pred.goles_local;
  const predGV = pred.goles_visita;

  if (predGL === realGL && predGV === realGV) return 5;

  const realRes = realGL > realGV ? 1 : realGL < realGV ? -1 : 0;
  const predRes = predGL > predGV ? 1 : predGL < predGV ? -1 : 0;

  if (realRes === predRes) return 2;
  return 0;
}

export async function GET() {
  const [matchesRes, predsRes] = await Promise.all([
    supabase.from('matches').select('*'),
    supabase.from('predictions').select('*'),
  ]);

  if (matchesRes.error) {
    return Response.json({ error: matchesRes.error.message }, { status: 500 });
  }
  if (predsRes.error) {
    return Response.json({ error: predsRes.error.message }, { status: 500 });
  }

  const matches = matchesRes.data;
  const predictions = predsRes.data;

  const matchById = {};
  matches.forEach((m) => {
    matchById[m.id] = m;
  });

  const byUser = {};
  predictions.forEach((p) => {
    if (!byUser[p.user_name]) byUser[p.user_name] = [];
    byUser[p.user_name].push(p);
  });

  const leaderboard = Object.keys(byUser).map((userName) => {
    const preds = byUser[userName];
    let total = 0;
    let exactos = 0;
    let aciertos = 0;
    preds.forEach((p) => {
      const match = matchById[p.match_id];
      if (!match) return;
      const pts = pointsFor(p, match);
      total += pts;
      if (pts === 5) exactos++;
      if (pts > 0) aciertos++;
    });
    return { userName, total, exactos, aciertos };
  });

  leaderboard.sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    if (b.exactos !== a.exactos) return b.exactos - a.exactos;
    return a.userName.localeCompare(b.userName);
  });

  const playedCount = matches.filter(
    (m) => m.goles_local !== null && m.goles_local !== undefined
  ).length;

  return Response.json({
    leaderboard,
    totalMatches: matches.length,
    playedCount,
  });
}
