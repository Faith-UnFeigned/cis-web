import { useLocalStorage } from "@mantine/hooks";
import { findStageTheme, STAGE_THEMES, type StageTheme } from "../styles/stageThemes";

/** The background picked for the hymn of the day and the Present view. */
export function useStageTheme(): [StageTheme, (id: StageTheme["id"]) => void] {
  const [id, setId] = useLocalStorage<StageTheme["id"]>({
    key: "stageTheme",
    defaultValue: STAGE_THEMES[0].id,
  });
  return [findStageTheme(id), setId];
}
