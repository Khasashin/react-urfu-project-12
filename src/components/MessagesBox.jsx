import { Box, Button, Flex, Group, Paper, ScrollArea, Stack, Text, TextInput } from "@mantine/core";
import { useState } from "react";

const MessagesBox = ({ channel, messages }) => {
  const [body, setBody] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setBody("");
  };

  return (
    <Paper withBorder radius={0} h="100%">
      <Flex direction="column" h="100%">
        <Box p="md" style={{ borderBottom: "1px solid var(--mantine-color-gray-3)" }}>
          <Text fw={700}>{channel ? `# ${channel.name}` : ""}</Text>
          <Text size="sm" c="dimmed">
            {`${messages.length} сообщений`}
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
          </Stack>
        </ScrollArea>
        <Box p="md" style={{ borderTop: "1px solid var(--mantine-color-gray-3)" }}>
          <form onSubmit={handleSubmit}>
            <Group gap="xs" wrap="nowrap">
              <TextInput
                flex={1}
                aria-label="Новое сообщение"
                placeholder="Введите сообщение..."
                value={body}
                onChange={(event) => setBody(event.currentTarget.value)}
              />
              <Button type="submit" disabled={!body.trim()}>
                Отправить
              </Button>
            </Group>
          </form>
        </Box>
      </Flex>
    </Paper>
  );
};

export default MessagesBox;
