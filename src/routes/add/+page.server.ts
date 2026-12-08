import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { Actions, PageServerLoad } from './$types';

type Artist = { id: number; name: string };

export const load = (async ({ fetch }) => {
  try {
    const res = await fetch(`${env.API_URL}/artists`);
    if (!res.ok) return { artists: [] as Artist[] };
    const artists: Artist[] = await res.json();
    // Nur das, was die Suche braucht, an den Client schicken
    return { artists: artists.map(({ id, name }) => ({ id, name })) };
  } catch {
    return { artists: [] as Artist[] };
  }
}) satisfies PageServerLoad;

export const actions = {
  default: async ({ request, fetch }) => {
    const data = await request.formData();

    // FormData liefert immer Strings (oder null)
    const title = String(data.get('title') ?? '').trim();
    const genre = String(data.get('genre') ?? '').trim();
    const artistId = Number(data.get('artistId'));

    // Einfache Vorab-Prüfung, die eigentliche Validierung macht Nest
    if (!title) {
      return fail(400, { title, genre, artistId, error: 'Bitte einen Titel angeben' });
    }
    if (!Number.isInteger(artistId) || artistId < 1) {
      return fail(400, { title, genre, artistId, error: 'Bitte einen Artist aus der Liste auswählen' });
    }
    const res = await fetch(`${env.API_URL}/tracks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        genre: genre || undefined,
        artists: [{ artistId, role: 'PRIMARY' }],
      }),
    });

    if (!res.ok) {
      const body = await res.json();
      const message = Array.isArray(body.message) ? body.message.join(', ') : body.message;
      // Mit fail() bleiben die eingegebenen Werte erhalten
      return fail(res.status, { title, genre, artistId, error: message });
    }

    const track = await res.json();
    return { success: true, track: { id: track.id, title: track.title } };
  },
} satisfies Actions;