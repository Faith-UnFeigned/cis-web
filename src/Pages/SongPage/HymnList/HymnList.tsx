import { Button, Center, List, Loader, Select, Space, Text, TextInput } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "@mantine/hooks";

import styles from "./HymnList.module.scss";
import { HymnListItem } from "./HymnListItem";
import { LoadError } from "../../../Components/LoadError/LoadError";
import { HymnSummary } from "../../../utils/types";
import { useHymnSearch } from "../../../utils/useHymnSearch";

type SortOrderOption = "number" | "alphabetically";

/**
 * This RegEx is used to extract the text in a hymn's title, since the
 * titles in the various hymnal files are written in differing formats
 */
const TITLE_REGEX = /^\s*\d*\.?:?\s*-?\s*’?‘?'?"?“?¿?¡?(.+)$/;

const getSortableTitle = ({ title }: HymnSummary) => TITLE_REGEX.exec(title)?.[1] ?? title;

export function HymnList({
    hymnalKey,
    list,
    selectedItem,
    handleItemClick,
}: {
    hymnalKey: string;
    list: HymnSummary[];
    selectedItem: number | null;
    handleItemClick: (hymnNumber: number) => void;
}) {
    const [filterText, setFilterText] = useState("");
    const [sortOrder, setSortOrder] = useLocalStorage<SortOrderOption>({
        key: "hymnListSortOrder",
        defaultValue: "number",
    });

    useEffect(() => {
        const listItem = document.getElementById("hymn-" + selectedItem);
        if (listItem) {
            listItem.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [selectedItem]);

    // Numbers and titles are matched right here, as the user types.
    const listToDisplay = useMemo(() => {
        const text = filterText.trim().toLowerCase();
        const result = list.filter(
            (hymn) =>
                hymn.title.toLowerCase().includes(text) ||
                hymn.number.toString().includes(text)
        );

        if (sortOrder === "alphabetically") {
            result.sort((a, b) =>
                getSortableTitle(a) > getSortableTitle(b) ? 1 : -1
            );
        }
        return result;
    }, [sortOrder, filterText, list]);

    // The index has no lyrics, so those are searched by the API.
    const search = useHymnSearch(hymnalKey, filterText);
    const { status: searchStatus, hasMore, loadMore } = search;
    const lyricsMatches = useMemo(() => {
        const listed = new Set(listToDisplay.map((hymn) => hymn.number));
        return search.results.filter((hymn) => !listed.has(hymn.number));
    }, [search.results, listToDisplay]);

    // A page may only have hymns which are already listed by title.
    useEffect(() => {
        if (searchStatus === "done" && hasMore && lyricsMatches.length === 0) {
            loadMore();
        }
    }, [searchStatus, hasMore, lyricsMatches.length, loadMore]);

    return (
        <List listStyleType="none" withPadding>
            <TextInput
                type="search"
                placeholder="Search songs"
                maxLength={256}
                onInput={(e) =>
                    setFilterText((e.target as HTMLInputElement).value)
                }
            />
            <Space style={{ height: "1em" }} />
            <label className={styles.sortOrderLabel}>
                Sort:&nbsp;&nbsp;
                <Select
                    style={{
                        width: 160,
                    }}
                    value={sortOrder}
                    onChange={(value) =>
                        value && setSortOrder(value as SortOrderOption)
                    }
                    variant="unstyled"
                    placeholder="Sort order"
                    data={[
                        {
                            value: "number",
                            label: "By hymn number",
                        },
                        {
                            value: "alphabetically",
                            label: "Alphabetically",
                        },
                    ]}
                />
            </label>
            <Space style={{ height: "1em" }} />
            {listToDisplay.map((item) => (
                <HymnListItem
                    key={item.number}
                    item={item}
                    selectedItem={selectedItem}
                    handleItemClick={handleItemClick}
                />
            ))}
            {lyricsMatches.length > 0 && (
                <Text size="sm" fw={600} c="dimmed" my="sm">
                    Found in lyrics
                </Text>
            )}
            {lyricsMatches.map((item) => (
                <HymnListItem
                    key={item.number}
                    item={item}
                    selectedItem={selectedItem}
                    handleItemClick={handleItemClick}
                />
            ))}
            {searchStatus === "loading" && (
                <Center p="sm">
                    <Loader size="sm" aria-label="Searching lyrics" />
                </Center>
            )}
            {searchStatus === "failed" && (
                <LoadError
                    message="The lyrics couldn’t be searched."
                    onRetry={loadMore}
                />
            )}
            {searchStatus === "done" && hasMore && lyricsMatches.length > 0 && (
                <Button variant="subtle" fullWidth onClick={loadMore}>
                    Show more
                </Button>
            )}
            {listToDisplay.length === 0 &&
                lyricsMatches.length === 0 &&
                (searchStatus === "idle" ||
                    (searchStatus === "done" && !hasMore)) && (
                    <Text size="sm" c="dimmed">
                        No hymns found
                    </Text>
                )}
        </List>
    );
}
