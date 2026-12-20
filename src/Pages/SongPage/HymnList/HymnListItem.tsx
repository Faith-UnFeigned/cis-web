import { List, Text, useMantineTheme } from "@mantine/core";
import { Link, useParams } from "react-router-dom";
import { useColorMode } from "../../../Context/ColorMode";
import type { HymnSearchResult } from "../../../utils/types";
import { getSongUrl } from "../../../data/hymnalsConfig";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";

export function HymnListItem({
  item,
  selectedItem,
  handleItemClick,
}: {
  /** A hymn from the index, or a search result with the line that matched. */
  item: HymnSearchResult;
  selectedItem: number | null;
  handleItemClick: (hymnNumber: number) => void;
}) {
  const theme = useMantineTheme();
  const { colorMode } = useColorMode();
  const { key = "" } = useParams();

  return (
    <Link
      to={getSongUrl(key, item.number)}
      onClick={() => handleItemClick(item.number)}
      aria-current={selectedItem === item.number ? "page" : undefined}
    >
      <List.Item
        id={"hymn-" + item.number}
        style={{
          cursor: "pointer",
          "--hover-color": theme.colors.gray[colorMode === "dark" ? 9 : 0],
          backgroundColor:
            selectedItem === item.number
              ? colorMode === "dark"
                ? theme.colors.green[9]
                : theme.colors.green[0]
              : "transparent",
          paddingLeft: theme.spacing.md,
          paddingTop: theme.spacing.xs,
          paddingBottom: theme.spacing.xs,
          // borderLeft: `3px solid ${theme.colors.blue[6]}`,
          borderRadius: theme.radius.sm,
          marginBottom: theme.spacing.xs,
        }}
      >
        <Text
          style={{
            fontWeight: selectedItem === item.number ? "bold" : "normal",
            color:
              selectedItem === item.number
                ? theme.colors.green[colorMode === "dark" ? 3 : 7]
                : undefined,
          }}
        >
          {`${item.number}. ${formatHymnTitle(item.title)}`}
        </Text>
        {item.excerpt && (
          <Text size="sm" c="dimmed">
            {item.excerpt}
          </Text>
        )}
      </List.Item>
    </Link>
  );
}
