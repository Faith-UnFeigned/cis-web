import { useDocumentTitle } from "@mantine/hooks";

import styles from "./NotFound.module.scss";
import { Button } from "../../Components/Button/Button";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { Quiet } from "../../Components/Quiet/Quiet";

export default function NotFound() {
  useDocumentTitle("404 - Not found");

  return (
    <PageLayout>
      <Container as="main" className={styles.page}>
        <h1>
          404 <Quiet>Not Found</Quiet>
        </h1>
        <p>There was no hymn found at this URL.</p>
        <Button to="/">Go to the homepage</Button>
      </Container>
    </PageLayout>
  );
}
