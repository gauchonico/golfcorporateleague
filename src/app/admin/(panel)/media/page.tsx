import { MediaLibrary } from "@/components/admin/media/MediaLibrary";
import { getRepository } from "@/lib/services";
import { isStorageConfigured } from "@/lib/storage";

export default async function AdminMediaPage() {
  const repo = getRepository();
  const ready = repo.provider === "neon" && isStorageConfigured();
  const items = ready ? await repo.listMedia() : [];

  return (
    <div className="space-y-6 px-1">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-forest">Media library</h1>
        <p className="text-sm text-stone">
          Upload photos once and use them across the site, such as event photos. Add a short description to each image.
        </p>
      </div>
      {ready ? (
        <MediaLibrary initial={items} />
      ) : (
        <p className="rounded-2xl bg-gold-100/70 px-4 py-3 text-sm text-gold-700">
          Media storage isn&apos;t configured on this server. It needs DATA_PROVIDER=neon and the MEDIA_S3_* settings (see README).
        </p>
      )}
    </div>
  );
}
