"use client";

import { ChangeEvent, useCallback, useMemo, useState } from "react";
import { Pacifico } from "next/font/google";
import Input from "@/components/Input";
import StoryCard from "@/modules/StoryCard";
import useDebounce from "@/hooks/useDebounce";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import styles from "./page.module.css";
import data from "./data.json";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

const ITEMS_PER_PAGE = 9;

export default function Home() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(searchTerm, 3000, true);

  const handleChangeInput = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setPage(1);
  };

  const normalize = (str: string) =>
    str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const stories = useMemo(() => {
    if (!debouncedSearch) return data;

    const term = normalize(debouncedSearch);

    return data.filter((story) => {
      const title = normalize(story.headlines.basic);
      const description = normalize(story.subheadlines?.basic);

      return title.includes(term) || description.includes(term);
    });
  }, [debouncedSearch]);

  const visibleStories = stories.slice(0, page * ITEMS_PER_PAGE);

  const hasMore = visibleStories.length < stories.length;

  const loadMore = useCallback(() => {
    setPage((prev) => prev + 1);
  }, []);

  const { triggerRef } = useInfiniteScroll({
    hasMore,
    onLoadMore: loadMore,
  });

  return (
    <main>
      <header className={styles.header}>
        <h1 className={pacifico.className}>Semillero Digital</h1>
      </header>
      <div className={styles.hero} />
      <div className={styles.search}>
        <div className={styles.searchInputContainer}>
          <Input className={styles.input} onChange={handleChangeInput} placeholder="Buscar..." />
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.grid}>
          {visibleStories.map((story) => (
            <StoryCard
              key={story._id}
              index={story.index}
              canonical_url={story.canonical_url}
              headlines__basic={story.headlines.basic}
              subheadlines__basic={story.subheadlines.basic}
            />
          ))}
        </div>
        {hasMore && (
          <div ref={triggerRef} className={styles.loader}>
            Cargando más datos...
          </div>
        )}
      </div>
    </main>
  );
}
