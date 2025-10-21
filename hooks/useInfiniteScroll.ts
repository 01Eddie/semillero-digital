import { useEffect, useRef, useState } from "react";

type UseInfiniteScrollProps = {
  hasMore: boolean;
  onLoadMore: () => void;
  rootMargin?: string;
};

/**
 * Hook para detectar cuando un elemento (trigger) es visible y cargar más contenido.
 */
function useInfiniteScroll({ hasMore, onLoadMore, rootMargin = "200px" }: UseInfiniteScrollProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (!hasMore) return; // no observar si no hay más datos

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin }
    );

    const currentTrigger = triggerRef.current;
    if (currentTrigger) observerRef.current.observe(currentTrigger);

    return () => {
      if (currentTrigger) observerRef.current?.unobserve(currentTrigger);
    };
  }, [hasMore, onLoadMore, rootMargin]);

  return { triggerRef, isIntersecting };
}

export default useInfiniteScroll;
