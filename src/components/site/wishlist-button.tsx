import { Heart } from "lucide-react";

import { useShop } from "@/hooks/use-shop";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

/** Icon-only toggle used on product tiles. */
export function WishlistButton({ productId, productName, className }: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist } = useShop();
  const active = isWishlisted(productId);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`Save ${productName} to wishlist`}
      onClick={() => toggleWishlist(productId)}
      className={cn(
        "inline-flex size-11 cursor-pointer items-center justify-center border border-border bg-background/95 text-foreground transition-colors hover:border-foreground",
        active && "border-bronze-deep",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-[1.125rem] w-[1.125rem] transition-colors",
          active && "fill-bronze-deep text-bronze-deep",
        )}
        strokeWidth={1.25}
      />
    </button>
  );
}
