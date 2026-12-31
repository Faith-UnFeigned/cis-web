import { IconArrowLeft, IconLink } from "@tabler/icons-react";
import { Link, useParams } from "react-router-dom";

import styles from "./BlogPost.module.scss";
import { Button } from "../../Components/Button/Button";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { formatPostDate, getPostMeta } from "../../data/posts";
import { useCopyLink } from "../../utils/useCopyLink";
import { usePageMeta } from "../../utils/usePageMeta";
import { getVisiblePosts } from "../../utils/getVisiblePosts";
import NotFound from "../NotFound/NotFound";
import { PostCard } from "./PostCard/PostCard";
import { PostPicture } from "./PostPicture/PostPicture";
import { POST_TEXTS } from "./posts";

export default function BlogPost() {
  const { slug } = useParams();
  const posts = getVisiblePosts();
  const post = posts.find((candidate) => candidate.slug === slug);
  usePageMeta(post && getPostMeta(post));
  const { label, copyLink } = useCopyLink();

  if (!post) return <NotFound />;

  const Text = POST_TEXTS[post.slug];
  const others = posts.filter((other) => other !== post).slice(0, 2);

  return (
    <PageLayout>
      <main>
        <Container>
          <article className={styles.article}>
            <Link to="/blog" className={styles.back}>
              <IconArrowLeft size={19} stroke={1.8} aria-hidden="true" />
              All posts
            </Link>
            <h1>{post.title}</h1>
            <div className={styles.details}>
              <p>
                {post.topic} · <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min
                read
              </p>
              <Button variant="soft" size="small" icon={<IconLink size={18} stroke={1.8} />} onClick={copyLink}>
                <span aria-live="polite">{label}</span>
              </Button>
            </div>
            <PostPicture slug={post.slug} className={styles.picture} />
            <div className={styles.text}>
              <Text />
            </div>
          </article>
        </Container>
        {others.length > 0 && (
          <Container as="section" className={styles.more}>
            <h2>Keep reading</h2>
            <div>
              {others.map((other) => (
                <PostCard key={other.slug} post={other} />
              ))}
            </div>
          </Container>
        )}
      </main>
    </PageLayout>
  );
}
