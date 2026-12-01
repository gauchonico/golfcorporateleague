import { ContentBoard } from "@/components/admin/ContentBoard";
import { getRepository } from "@/lib/services";

export default async function AdminContentPage() {
  const posts = await getRepository().getPosts();
  return (
    <div className="space-y-4 px-1">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-forest">Content</h1>
        <p className="text-sm text-stone">
          News and press releases move through <strong>Draft → Review → Published → Archived</strong>. Only published
          items appear on the public site.
        </p>
      </div>
      <ContentBoard initial={posts} />
    </div>
  );
}
