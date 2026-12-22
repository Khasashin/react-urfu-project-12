import { Alert, Button, Group, Modal, Stack, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef } from "react";

const validateChannelName = (value, existingNames) => {
  const trimmed = value.trim();
  if (trimmed.length < 3 || trimmed.length > 20) {
    return "От 3 до 20 символов";
  }
  if (existingNames.includes(trimmed)) {
    return "Должно быть уникальным";
  }
  return null;
};

const ChannelNameForm = ({
  initialName,
  existingNames,
  label,
  submitLabel,
  onSubmit,
  onCancel,
  isPending,
  error,
}) => {
  const inputRef = useRef(null);
  const form = useForm({
    initialValues: { name: initialName },
    validate: {
      name: (value) => validateChannelName(value, existingNames),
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
          label={label}
          placeholder="Имя канала"
          disabled={isPending}
          {...form.getInputProps("name")}
        />
        {error && (
          <Alert color="red" variant="light" role="alert">
            Ошибка соединения
          </Alert>
        )}
        <Group justify="flex-end" gap="xs">
          <Button variant="default" onClick={onCancel} disabled={isPending}>
            Отменить
          </Button>
          <Button type="submit" loading={isPending}>
            {submitLabel}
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
  const targetChannel = channels.find((item) => item.id === modal.channelId);
  const existingNames = channels.map((item) => item.name);

  if (modal.type === "add") {
    return (
      <Modal opened onClose={onClose} title="Добавить канал" centered>
        <ChannelNameForm
          key="add"
          initialName=""
          existingNames={existingNames}
          label="Имя канала"
          submitLabel="Отправить"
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
      <Modal opened onClose={onClose} title="Переименовать канал" centered>
        <ChannelNameForm
          key={targetChannel.id}
          initialName={targetChannel.name}
          existingNames={otherNames}
          label="Имя канала"
          submitLabel="Отправить"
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
      <Modal opened onClose={onClose} title="Удалить канал" centered>
        <Stack>
          <Text>Уверены?</Text>
          {error && (
            <Alert color="red" variant="light" role="alert">
              Ошибка соединения
            </Alert>
          )}
          <Group justify="flex-end" gap="xs">
            <Button variant="default" onClick={onClose} disabled={isPending}>
              Отменить
            </Button>
            <Button color="red" onClick={() => onRemove(targetChannel.id)} loading={isPending}>
              Удалить
            </Button>
          </Group>
        </Stack>
      </Modal>
    );
  }

  return null;
};

export default ChannelModal;
