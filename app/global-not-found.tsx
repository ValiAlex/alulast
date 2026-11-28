import { loadPage, WpBody, WpDocument } from '@/lib/pages';

// The original WordPress 404 page.
export default function GlobalNotFound() {
  const page = loadPage(['__404'])!;
  return (
    <WpDocument page={page}>
      <WpBody page={page} />
    </WpDocument>
  );
}
