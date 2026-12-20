import { Center, TypographyStylesProvider } from "@mantine/core";
import { useDocumentTitle } from "@mantine/hooks";
import { useParams } from "react-router-dom";

import classes from "./HymnPreview.module.css";
import { NoHymnMessage } from "../ErrorMessages/ErrorMessages";
import { LoadError } from "../../../Components/LoadError/LoadError";
import { Hymn } from "../../../utils/types";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { HymnContent } from "./HymnContent";
import { HymnPreviewSkeleton } from "../SongPageSkeletons";

export default function HymnPreview({
  hymn,
  title,
  status,
  onRetry,
  textSize,
}: {
  hymn: Hymn | null;
  /** The hymn's title, which may be known before its lyrics are loaded. */
  title: string | undefined;
  /** Why there is no `hymn`, when there is none. */
  status: "loading" | "missing" | "failed";
  onRetry: () => void;
  textSize: number;
}) {
  const { key } = useParams();
  const hymnalTitle = useHymnalsConfig().findHymnal(key)?.title;

  useDocumentTitle(
    [title, hymnalTitle || "Christ in Song"].filter(Boolean).join(" | "),
  );

  return (
    <Center>
      {hymn ? (
        <TypographyStylesProvider
          className={classes.preview}
          style={{ fontSize: `${textSize}em` }}
        >
          <HymnContent hymn={hymn} />
        </TypographyStylesProvider>
      ) : status === "loading" ? (
        <HymnPreviewSkeleton />
      ) : status === "missing" ? (
        <NoHymnMessage />
      ) : (
        <LoadError message="This hymn couldn’t be loaded." onRetry={onRetry} />
      )}
    </Center>
  );
}
