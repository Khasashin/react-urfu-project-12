import { Alert, Button, Group, Modal, Stack, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const ChannelNameForm = ({ initialName, existingNames, onSubmit, onCancel, isPending, error }) => {
  const { t } = useTranslation();
  const inputRef = useRef(null);
  const form = useForm({
    initialValues: { name: initialName },
    validate: {
      name: (value) => {
        const trimmed = value.trim();
        if (trimmed.length < 3 || trimmed.length > 20) {
          return t("validation.range");
        }
        if (existingNames.includes(trimmed)) {
          return t("validation.unique");
        }
        return null;
      },
    },
  });

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSubmit = async ({ name }) => {
    await onSubmit(name.trim());
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          ref={inputRef}
          data-autofocus
          id="channel-name"
          name="name"
          label={t("channels.nameLabel")}
          placeholder={t("channels.namePlaceholder")}
          disabled={isPending}
          {...form.getInputProps("name")}
        />
        {error && (
          <Alert color="red" variant="light" role="alert">
            {t("errors.network")}
          </Alert>
        )}
        <Group justify="flex-end" gap="xs">
          <Button variant="default" onClick={onCancel} disabled={isPending}>
            {t("channels.cancel")}
          </Button>
          <Button type="submit" loading={isPending}>
            {t("channels.submit")}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

const ChannelModal = ({
  modal,
  channels,
  onClose,
  onAdd,
  onRename,
  onRemove,
  isPending,
  error,
}) => {
  const { t } = useTranslation();
  const targetChannel = channels.find((item) => item.id === modal.channelId);
  const existingNames = channels.map((item) => item.name);

  if (modal.type === "add") {
    return (
      <Modal opened onClose={onClose} title={t("channels.addTitle")} centered>
        <ChannelNameForm
          key="add"
          initialName=""
          existingNames={existingNames}
          onSubmit={onAdd}
          onCancel={onClose}
          isPending={isPending}
          error={error}
        />
      </Modal>
    );
  }

  if (modal.type === "rename" && targetChannel) {
    const otherNames = channels
      .filter((item) => item.id !== targetChannel.id)
      .map((item) => item.name);

    return (
      <Modal opened onClose={onClose} title={t("channels.renameTitle")} centered>
        <ChannelNameForm
          key={targetChannel.id}
          initialName={targetChannel.name}
          existingNames={otherNames}
          onSubmit={(name) => onRename(targetChannel.id, name)}
          onCancel={onClose}
          isPending={isPending}
          error={error}
        />
      </Modal>
    );
  }

  if (modal.type === "remove" && targetChannel) {
    return (
      <Modal opened onClose={onClose} title={t("channels.removeTitle")} centered>
        <Stack>
          <Text>{t("channels.confirmRemove")}</Text>
          {error && (
            <Alert color="red" variant="light" role="alert">
              {t("errors.network")}
            </Alert>
          )}
          <Group justify="flex-end" gap="xs">
            <Button variant="default" onClick={onClose} disabled={isPending}>
              {t("channels.cancel")}
            </Button>
            <Button color="red" onClick={() => onRemove(targetChannel.id)} loading={isPending}>
              {t("channels.remove")}
            </Button>
          </Group>
        </Stack>
      </Modal>
    );
  }

  return null;
};

export default ChannelModal;
