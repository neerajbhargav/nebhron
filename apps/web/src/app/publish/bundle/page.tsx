import { loadCatalog } from "@/lib/catalog";
import { PublishBundleForm } from "./PublishBundleForm";

export default function PublishBundlePage() {
  const catalog = loadCatalog();
  const resources = catalog.resources.map((r) => ({
    slug: r.slug,
    name: r.name,
    type: r.type,
    description: r.description,
  }));

  return <PublishBundleForm resources={resources} />;
}
