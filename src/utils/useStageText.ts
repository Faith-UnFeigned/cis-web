import { useLocalStorage } from "@mantine/hooks";

import { DEFAULT_TYPEFACE_ID, getTypefaceId } from "../styles/typefaces";

/** Text sizes in the Present view, where 1 is 100%. */
export const STAGE_SIZES = [0.7, 0.85, 1, 1.2, 1.4];

/** Text options of the Present view. The hymn page has its own, in `useReadingSettings`. */
export function useStageText() {
  const [size, setSize] = useLocalStorage({
    key: "stageTextSize",
    defaultValue: 1,
    deserialize: (value) => Number(value) || 1,
  });
  const [savedTypefaceId, setTypefaceId] = useLocalStorage({
    key: "stageTypeface",
    defaultValue: DEFAULT_TYPEFACE_ID,
  });
  return { size, setSize, typefaceId: getTypefaceId(savedTypefaceId), setTypefaceId };
}
