import { Alert, Button } from "@mantine/core";
import { IconInfoCircle, IconReload } from "@tabler/icons-react";

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Alert variant="light" color="red" title="Failed to load" icon={<IconInfoCircle />} role="alert">
      <p style={{ marginTop: 0 }}>{message} Check your connection and try again.</p>
      <Button size="xs" leftSection={<IconReload size={16} />} onClick={onRetry}>
        Try again
      </Button>
    </Alert>
  );
}
