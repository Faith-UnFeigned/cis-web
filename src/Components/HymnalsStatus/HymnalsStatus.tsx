import { Center, Loader } from "@mantine/core";
import { useHymnalsConfig } from "../../Context/HymnalsConfig";
import { LoadError } from "../LoadError/LoadError";

/** Stands in for the list of hymnals while there is nothing to list. */
export function HymnalsStatus() {
  const { hymnals, status, refresh } = useHymnalsConfig();

  if (hymnals.length > 0) return null;
  if (status === "failed") {
    return <LoadError message="The list of hymnals couldn’t be loaded." onRetry={refresh} />;
  }
  return (
    <Center p="xl">
      <Loader aria-label="Loading hymnals" />
    </Center>
  );
}
