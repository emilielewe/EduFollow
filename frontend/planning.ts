export type Devoir = { id: number; titre: string; echeance: string };

export function dateFr(iso: string) {
  return iso.split('-').reverse().join('/');
}

export async function charger(api: string): Promise<Devoir[]> {
  const response = await fetch(api + '/devoirs');
  if (!response.ok) throw new Error('Planning indisponible');
  return response.json();
}
