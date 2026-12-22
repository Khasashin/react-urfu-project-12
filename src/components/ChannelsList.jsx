import { Button, Group, Paper, ScrollArea, Stack, Text } from "@mantine/core";

const ChannelsList = ({ channels, activeChannelId, onSelect }) => (
  <Paper withBorder p="sm" radius={0} h="100%">
    <Group justify="space-between" mb="sm" px="xs">
      <Text fw={700}>Каналы</Text>
    </Group>
    <ScrollArea h="calc(100vh - 180px)">
      <Stack gap={4}>
        {channels.map((channel) => {
          const isActive = channel.id === activeChannelId;
          return (
            <Button
              key={channel.id}
              variant={isActive ? "filled" : "subtle"}
              color={isActive ? "blue" : "gray"}
              justify="flex-start"
              fullWidth
              onClick={() => onSelect(channel.id)}
            >
              {`# ${channel.name}`}
            </Button>
          );
        })}
      </Stack>
    </ScrollArea>
  </Paper>
);

export default ChannelsList;
