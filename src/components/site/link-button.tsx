import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LinkButtonProps = ComponentProps<"a"> & VariantProps<typeof buttonVariants>;

/**
 * An anchor styled as a button. The shadcn/Base-UI <Button> has no `asChild`,
 * so we apply the same variants directly to a real <a> for phone/map links.
 */
export function LinkButton({
  className,
  variant,
  size,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
