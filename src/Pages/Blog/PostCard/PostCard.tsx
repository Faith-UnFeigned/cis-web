import { Link } from "react-router-dom";

import styles from "./PostCard.module.scss";
import { formatPostDate, getPostUrl, type Post } from "../../../data/posts";
import { PostPicture } from "../PostPicture/PostPicture";

/** A card that opens a post. `isLead` is the large one at the top of the blog. */
export function PostCard({ post, isLead = false }: { post: Post; isLead?: boolean }) {
  return (
    <Link className={isLead ? `${styles.card} ${styles.lead}` : styles.card} to={getPostUrl(post.slug)}>
      <PostPicture slug={post.slug} className={styles.picture} />
      <div className={styles.text}>
        <p>
          {post.topic} · <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
        <h2>{post.title}</h2>
        <p>{post.summary}</p>
      </div>
    </Link>
  );
}
