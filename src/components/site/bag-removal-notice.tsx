import { useShop } from "@/hooks/use-shop";
import { cn } from "@/lib/utils";

export function BagRemovalNotice({ className }: { className?: string }) {
  const { removedProduct, undoRemoveFromBag } = useShop();
  return (
    <div
      className={cn(
        removedProduct && "flex items-center justify-between gap-4 border-y border-border py-2",
        removedProduct && className,
      )}
    >
      <p role="status" className="text-xs leading-relaxed text-muted-foreground">
        {removedProduct ? `${removedProduct} removed from your bag.` : ""}
      </p>
      {removedProduct ? (
        <button
          type="button"
          className="eyebrow link-line min-h-11 shrink-0 cursor-pointer"
          onClick={undoRemoveFromBag}
        >
          Undo
        </button>
      ) : null}
    </div>
  );
}
