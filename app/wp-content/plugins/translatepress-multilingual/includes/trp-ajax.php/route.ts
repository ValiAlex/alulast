import ajax from '@/content/ajax.json';

// TranslatePress translates strings inserted by JavaScript on French pages; answer from
// the translations captured on the live site.
const translations = ajax.translations as Record<string, unknown>;

export async function POST(request: Request) {
  const data = await request.formData();
  let originals: string[] = [];
  try {
    originals = JSON.parse(String(data.get('originals') ?? '[]'));
  } catch {}
  return Response.json(originals.map((o) => translations[o.trim()]).filter(Boolean));
}
