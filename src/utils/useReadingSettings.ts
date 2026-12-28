import { useLocalStorage } from "@mantine/hooks";

import { DEFAULT_TYPEFACE_ID, getTypefaceId } from "../styles/typefaces";

export type Alignment = "left" | "center" | "right";

/** Text sizes on the hymn page, where 1 is 100%. */
export const READING_SIZES = [0.84, 1, 1.18, 1.4];

/** What "100%" is in storage. Sizes saved before the redesign used the same key. */
const STORED_DEFAULT_SIZE = 1.2;

/** How the visitor likes to read lyrics, remembered on this device. */
export function useReadingSettings() {
  const [storedSize, setStoredSize] = useLocalStorage({
    key: "textSize",
    defaultValue: STORED_DEFAULT_SIZE,
    deserialize: (value) => Number(value) || STORED_DEFAULT_SIZE,
  });
  const [savedTypefaceId, setTypefaceId] = useLocalStorage({
    key: "lyricsTypeface",
    defaultValue: DEFAULT_TYPEFACE_ID,
  });
  const [alignment, setAlignment] = useLocalStorage<Alignment>({
    key: "lyricsAlignment",
    defaultValue: "left",
  });

  return {
    size: storedSize / STORED_DEFAULT_SIZE,
    setSize: (size: number) => setStoredSize(size * STORED_DEFAULT_SIZE),
    typefaceId: getTypefaceId(savedTypefaceId),
    setTypefaceId,
    alignment,
    setAlignment,
  };
}

export type ReadingSettings = ReturnType<typeof useReadingSettings>;
