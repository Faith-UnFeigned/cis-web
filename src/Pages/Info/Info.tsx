import {
  IconBrandAppstore,
  IconBrandGithub,
  IconBrandGooglePlay,
  IconHelp,
  IconShare,
} from "@tabler/icons-react";
import { useDocumentTitle } from "@mantine/hooks";

import styles from "./Info.module.scss";
import { LinkCard, type LinkCardItem } from "../../Components/LinkCard/LinkCard";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { ANDROID_PLAY_STORE_URL, IOS_APP_STORE_URL } from "../../utils/mobileAppBanner";

const shareWebsite = async () => {
  try {
    await navigator.share({ url: window.location.origin, title: "Christ in Song on the Web" });
  } catch {
    // The visitor closed the share sheet.
  }
};

export default function InfoPage() {
  useDocumentTitle("Info | Christ in Song on the Web");

  const links: LinkCardItem[] = [
    {
      label: "View Source Code",
      href: "https://github.com/Faith-UnFeigned/cis-web",
      Icon: IconBrandGithub,
    },
    {
      label: "Help or Feedback",
      href: "mailto:tmzon08@gmail.com?subject=Christ in Song Web App",
      Icon: IconHelp,
    },
    // Some browsers can't share.
    ...("share" in navigator ? [{ label: "Share This Website", onClick: shareWebsite, Icon: IconShare }] : []),
    { label: "Download the Android App", href: ANDROID_PLAY_STORE_URL, Icon: IconBrandGooglePlay },
    { label: "Download the iOS App", href: IOS_APP_STORE_URL, Icon: IconBrandAppstore },
  ];

  return (
    <PageLayout>
      <Container as="main" className={styles.page}>
        <h1>Info</h1>
        <div>
          <LinkCard links={links} />
          <div className={styles.text}>
            <p>The Christ In Song web app was made with ❤️ by Faith Unfeigned</p>
            <p>If you enjoy using this app please consider sharing it to others</p>
            <p>Special thanks to all the wonderful saints who provided hymnals to include in this app.</p>
          </div>
        </div>
      </Container>
    </PageLayout>
  );
}
