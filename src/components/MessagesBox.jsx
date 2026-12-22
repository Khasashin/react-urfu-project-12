import {
  Alert,
  Box,
  Button,
  Flex,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const MessagesBox = ({ channel, messages, onSend, isSending, sendError }) => {
  const { t } = useTranslation();
  const [body, setBody] = useState("");
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [channel?.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = body.trim();
    if (!trimmed || !channel) {
      return;
    }

    try {
      await onSend(trimmed);
      setBody("");
      inputRef.current?.focus();
    } catch {
      inputRef.current?.focus();
    }
  };

  return (
    <Paper withBorder radius={0} h="100%">
      <Flex direction="column" h="100%">
        <Box p="md" style={{ borderBottom: "1px solid var(--mantine-color-gray-3)" }}>
          <Text fw={700}>{channel ? `# ${channel.name}` : ""}</Text>
          <Text size="sm" c="dimmed">
            {t("messages.count", { count: messages.length })}
          </Text>
        </Box>
        <ScrollArea flex={1} p="md">
          <Stack gap="xs">
            {messages.map((message) => (
              <Text key={message.id} style={{ overflowWrap: "anywhere" }}>
                <Text span fw={700}>
                  {message.username}
                </Text>
                {`: ${message.body}`}
              </Text>
            ))}
            <div ref={endRef} />
          </Stack>
        </ScrollArea>
        <Box p="md" style={{ borderTop: "1px solid var(--mantine-color-gray-3)" }}>
          {sendError && (
            <Alert color="red" variant="light" mb="xs" role="alert">
              {t("errors.network")}
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
            <Group gap="xs" wrap="nowrap">
              <TextInput
                ref={inputRef}
                flex={1}
                aria-label={t("messages.inputLabel")}
                placeholder={t("messages.inputPlaceholder")}
                value={body}
                disabled={isSending}
                onChange={(event) => setBody(event.currentTarget.value)}
              />
              <Button type="submit" disabled={!body.trim() || isSending} loading={isSending}>
                {t("messages.send")}
              </Button>
            </Group>
          </form>
        </Box>
      </Flex>
    </Paper>
  );
};

export default MessagesBox;
