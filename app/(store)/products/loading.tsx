import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/ui/container";

export default function ProductsLoading() {
  return (
    <Container className="py-10 lg:py-14">
      <div className="mb-8 h-12 w-64 animate-pulse rounded-xl bg-foreground/8" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </Container>
  );
}
