import Image from "next/image";
import styles from "./styles.module.css";

interface StoryProps {
  index: number;
  canonical_url: string;
  headlines__basic: string;
  subheadlines__basic: string;
}

const StoryCard = (story: StoryProps) => {
  return (
    <a className={styles.card} href={"https://elcomercio.pe" + story.canonical_url} target="_blank">
      <Image
        src={`https://picsum.photos/id/${story.index}/450/300`}
        alt={story.headlines__basic}
        width={450}
        height={300}
      />
      <h2>
        {story.headlines__basic} <span>-&gt;</span>
      </h2>
      <p>{story.subheadlines__basic}</p>
    </a>
  );
};

export default StoryCard;
