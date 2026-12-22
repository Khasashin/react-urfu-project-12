import { ActionIcon, Button, Group, Menu, Paper, ScrollArea, Stack, Text } from "@mantine/core";
import { useTranslation } from "react-i18next";

const ChannelsList = ({ channels, activeChannelId, onSelect, onAdd, onRename, onRemove }) => {
  const { t } = useTranslation();

  return (
    <Paper withBorder p="sm" radius={0} h="100%">
      <Group justify="space-between" mb="sm" px="xs" wrap="nowrap">
        <Text fw={700}>{t("channels.title")}</Text>
        <ActionIcon
          variant="outline"
          size="sm"
          onClick={onAdd}
          aria-label={t("channels.addButton")}
        >
          {t("channels.addButton")}
        </ActionIcon>
      </Group>
      <ScrollArea h="calc(100vh - 180px)">
        <Stack gap={4}>
          {channels.map((channel) => {
            const isActive = channel.id === activeChannelId;
            const variant = isActive ? "filled" : "subtle";
            const color = isActive ? "blue" : "gray";

            if (!channel.removable) {
              return (
                <Button
                  key={channel.id}
                  variant={variant}
                  color={color}
                  justify="flex-start"
                  fullWidth
                  leftSection="#"
                  styles={{
                    section: { marginInlineEnd: 4 },
                    label: { overflow: "hidden", textOverflow: "ellipsis" },
                  }}
                  onClick={() => onSelect(channel.id)}
                >
                  {channel.name}
                </Button>
              );
            }

            return (
              <Group key={channel.id} gap={0} wrap="nowrap">
                <Button
                  variant={variant}
                  color={color}
                  justify="flex-start"
                  flex={1}
                  miw={0}
                  leftSection="#"
                  styles={{
                    root: { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
                    section: { marginInlineEnd: 4 },
                    label: { overflow: "hidden", textOverflow: "ellipsis" },
                  }}
                  onClick={() => onSelect(channel.id)}
                >
                  {channel.name}
                </Button>
                <Menu position="bottom-end" withinPortal>
                  <Menu.Target>
                    <Button
                      variant={variant}
                      color={color}
                      px="xs"
                      aria-label={t("channels.manage")}
                      styles={{
                        root: { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 },
                      }}
                    >
                      ▾
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item onClick={() => onRemove(channel.id)}>
                      {t("channels.remove")}
                    </Menu.Item>
                    <Menu.Item onClick={() => onRename(channel.id)}>
                      {t("channels.rename")}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            );
          })}
        </Stack>
      </ScrollArea>
    </Paper>
  );
};

export default ChannelsList;
