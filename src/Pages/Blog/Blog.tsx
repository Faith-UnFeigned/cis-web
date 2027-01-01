import { useState } from "react";

import styles from "./Blog.module.scss";
import { Button } from "../../Components/Button/Button";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { Quiet } from "../../Components/Quiet/Quiet";
import { SegmentedControl } from "../../Components/SegmentedControl/SegmentedControl";
import { ANDROID_PLAY_STORE_URL, IOS_APP_STORE_URL } from "../../data/links";
import { PAGES } from "../../data/pageMeta";
import { POST_TOPICS, type PostTopic } from "../../data/posts";
import { usePageMeta } from "../../utils/usePageMeta";
import { getVisiblePosts } from "../../utils/getVisiblePosts";
import { PostCard } from "./PostCard/PostCard";

export default function Blog() {
  usePageMeta(PAGES.blog);

  const posts = getVisiblePosts();
  const [topic, setTopic] = useState<PostTopic | "All">("All");
  const topics = POST_TOPICS.filter((option) => posts.some((post) => post.topic === option));
  const [lead, ...others] = posts.filter((post) => topic === "All" || post.topic === topic);

  return (
    <PageLayout>
      <Container as="main" className={styles.page}>
        <div className={styles.heading}>
          <h1>
            News and stories <Quiet block>behind the songs.</Quiet>
          </h1>
          {topics.length > 1 && (
            <SegmentedControl
              label="Topic"
              options={(["All", ...topics] as const).map((option) => ({ value: option, label: option }))}
              value={topic}
              onChange={setTopic}
            />
          )}
        </div>

        {lead ? <PostCard post={lead} isLead /> : <p className={styles.empty}>The first post is on its way.</p>}
        {others.length > 0 && (
          <div className={styles.posts}>
            {others.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        <section className={styles.apps}>
          <div>
            <h2>Sing along on your phone</h2>
            <p>Christ in Song is on iPhone and Android.</p>
          </div>
          <div className={styles.stores}>
            <Button href={IOS_APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              App Store
            </Button>
            <Button variant="soft" href={ANDROID_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              Google Play
            </Button>
          </div>
        </section>
      </Container>
    </PageLayout>
  );
}
