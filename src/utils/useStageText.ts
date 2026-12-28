import { useLocalStorage } from "@mantine/hooks";

import { STAGE_TYPEFACES } from "../styles/typefaces";

/** Text sizes in the Present view, where 1 is 100%. */
export const STAGE_SIZES = [0.7, 0.85, 1, 1.2, 1.4];

/** Text options of the Present view. The hymn page has its own, in `useReadingSettings`. */
export function useStageText() {
  const [size, setSize] = useLocalStorage({
    key: "stageTextSize",
    defaultValue: 1,
    deserialize: (value) => Number(value) || 1,
  });
  const [typefaceId, setTypefaceId] = useLocalStorage({
    key: "stageTypeface",
    defaultValue: STAGE_TYPEFACES[0].id,
  });
  return { size, setSize, typefaceId, setTypefaceId };
}
