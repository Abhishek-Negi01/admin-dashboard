import { useProductStatus } from "@/hooks/useProductStatus";
import { useToast } from "@/hooks/useToast";

export function PublishToggle({ product }) {
  const { isPublished, togglePublished } = useProductStatus();
  const { addToast } = useToast();
  const published = isPublished(product);

  const handleToggle = (e) => {
    e.stopPropagation(); // don't trigger row/card click-through to detail page
    togglePublished(product);
    addToast(
      `"${product.title}" is now ${published ? "hidden" : "published"}`,
      published ? "warning" : "success",
      2500,
    );
  };

  return (
    <button
      onClick={handleToggle}
      role="switch"
      aria-checked={published}
      aria-label={`${published ? "Hide" : "Publish"} ${product.title}`}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${published ? "bg-success" : "bg-surface-inset"}`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${published ? "translate-x-4" : "translate-x-0.5"}`}
      />
    </button>
  );
}
