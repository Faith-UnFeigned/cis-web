import { FormEvent, useEffect, useRef } from "react";
import {
  AppShell,
  Burger,
  Group,
  Tooltip,
  ActionIcon,
  NumberInput,
} from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

import classes from "./AppHeader.module.css";
import { getSongUrl } from "../../../data/hymnalsConfig";
import { useNavigate, useParams } from "react-router-dom";
import { LanguageSelector } from "./LanguageSelector";

/** How long to wait for another digit, so typing "244" doesn't open 2 and 24 first. */
const NUMBER_INPUT_DELAY_MS = 400;

export function AppHeader({
  drawerOpened,
  toggle,
  selectedItem,
  previousNumber,
  nextNumber,
}: {
  drawerOpened: boolean;
  toggle: () => void;
  selectedItem: number | null;
  /** The neighbouring hymns, if any. Numbers aren't always contiguous. */
  previousNumber: number | undefined;
  nextNumber: number | undefined;
}) {
  const navigate = useNavigate();
  const { key = "" } = useParams();

  const inputTimeoutRef = useRef<number>();

  // Opening a hymn in any other way cancels the number still being typed.
  useEffect(
    () => () => window.clearTimeout(inputTimeoutRef.current),
    [key, selectedItem],
  );

  const navigateToSong = (song: number) =>
    navigate(getSongUrl(key, song));

  const onNumberInput = (event: FormEvent<HTMLInputElement>) => {
    const text = (event.target as HTMLInputElement).value;
    const value = Number(text);
    window.clearTimeout(inputTimeoutRef.current);
    if (!Number.isNaN(value) && text.trim() !== "") {
      inputTimeoutRef.current = window.setTimeout(
        () => navigateToSong(value),
        NUMBER_INPUT_DELAY_MS,
      );
    }
  };

  return (
    <AppShell.Header>
      <Group
        h="100%"
        px="md"
        gap="xs"
        align="center"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: "row",
        }}
      >
        <Burger
          opened={drawerOpened}
          onClick={toggle}
          hiddenFrom="sm"
          size="sm"
        />

        <Group gap="sm" align="center" style={{ justifySelf: "center" }}>
          <Tooltip label="Previous hymn">
            <ActionIcon
              size={35}
              variant="default"
              aria-label="Previous hymn"
              disabled={previousNumber === undefined}
              onClick={() => previousNumber !== undefined && navigateToSong(previousNumber)}
            >
              <IconChevronLeft />
            </ActionIcon>
          </Tooltip>
          <NumberInput
            className={classes.input}
            placeholder="Hymn"
            hideControls
            value={selectedItem || undefined}
            onInput={onNumberInput}
          />
          <Tooltip label="Next hymn">
            <ActionIcon
              size={35}
              variant="default"
              aria-label="Next hymn"
              disabled={nextNumber === undefined}
              onClick={() => nextNumber !== undefined && navigateToSong(nextNumber)}
            >
              <IconChevronRight />
            </ActionIcon>
          </Tooltip>
        </Group>

        <Group>
          <LanguageSelector selectedItem={selectedItem} />
        </Group>
      </Group>
    </AppShell.Header>
  );
}
