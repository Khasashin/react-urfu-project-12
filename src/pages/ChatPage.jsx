import { Alert, Center, Container, Grid, Loader } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  addChannel,
  fetchChannels,
  fetchMessages,
  removeChannel,
  renameChannel,
  sendMessage,
} from "../api/chat.js";
import { HttpError } from "../api/client.js";
import ChannelModal from "../components/ChannelModal.jsx";
import ChannelsList from "../components/ChannelsList.jsx";
import MessagesBox from "../components/MessagesBox.jsx";
import useAuthStore from "../store/useAuthStore.js";
import useUiStore from "../store/useUiStore.js";
import { cleanText } from "../utils/profanity.js";

const ChatPage = () => {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const logout = useAuthStore((state) => state.logout);
  const currentChannelId = useUiStore((state) => state.currentChannelId);
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);
  const modal = useUiStore((state) => state.modal);
  const openModal = useUiStore((state) => state.openModal);
  const closeModal = useUiStore((state) => state.closeModal);
  const queryClient = useQueryClient();

  const notifyError = (message) => {
    notifications.show({ message, color: "red" });
  };

  const notifySuccess = (message) => {
    notifications.show({ message, color: "green" });
  };

  const channelsQuery = useQuery({
    queryKey: ["channels"],
    queryFn: () => fetchChannels(token),
    enabled: Boolean(token),
  });

  const messagesQuery = useQuery({
    queryKey: ["messages"],
    queryFn: () => fetchMessages(token),
    enabled: Boolean(token),
  });

  const sendMessageMutation = useMutation({
    mutationFn: ({ body, channelId }) =>
      sendMessage(token, { body: cleanText(body), channelId, username }),
    onSuccess: (message) => {
      queryClient.setQueryData(["messages"], (old = []) => {
        if (old.some((item) => item.id === message.id)) {
          return old;
        }
        return [...old, message];
      });
    },
    onError: () => {
      notifyError(t("errors.network"));
    },
  });

  const addChannelMutation = useMutation({
    mutationFn: (name) => addChannel(token, cleanText(name)),
    onSuccess: (channel) => {
      queryClient.setQueryData(["channels"], (old = []) => {
        if (old.some((item) => item.id === channel.id)) {
          return old;
        }
        return [...old, channel];
      });
      setCurrentChannelId(channel.id);
      closeModal();
      notifySuccess(t("notifications.channelCreated"));
    },
    onError: () => {
      notifyError(t("errors.network"));
    },
  });

  const renameChannelMutation = useMutation({
    mutationFn: ({ id, name }) => renameChannel(token, { id, name: cleanText(name) }),
    onSuccess: (channel) => {
      queryClient.setQueryData(["channels"], (old = []) =>
        old.map((item) => (item.id === channel.id ? channel : item)),
      );
      closeModal();
      notifySuccess(t("notifications.channelRenamed"));
    },
    onError: () => {
      notifyError(t("errors.network"));
    },
  });

  const removeChannelMutation = useMutation({
    mutationFn: (id) => removeChannel(token, id),
    onSuccess: (_data, id) => {
      const remaining =
        queryClient.getQueryData(["channels"])?.filter((item) => item.id !== id) ?? [];
      queryClient.setQueryData(["channels"], remaining);
      queryClient.setQueryData(["messages"], (old = []) =>
        old.filter((message) => message.channelId !== id),
      );
      if (currentChannelId === id) {
        setCurrentChannelId(remaining[0]?.id ?? null);
      }
      closeModal();
      notifySuccess(t("notifications.channelRemoved"));
    },
    onError: () => {
      notifyError(t("errors.network"));
    },
  });

  const error = channelsQuery.error || messagesQuery.error;

  useEffect(() => {
    if (!error) {
      return;
    }
    if (error instanceof HttpError && error.status === 401) {
      logout();
      return;
    }
    notifications.show({ message: t("errors.loadFailed"), color: "red" });
  }, [error, logout, t]);

  if (channelsQuery.isLoading || messagesQuery.isLoading) {
    return (
      <Center py="xl">
        <Loader />
      </Center>
    );
  }

  if (error) {
    return (
      <Container py="xl">
        <Alert color="red" role="alert">
          {t("errors.loadFailed")}
        </Alert>
      </Container>
    );
  }

  const channels = channelsQuery.data ?? [];
  const messages = messagesQuery.data ?? [];
  const activeChannel = channels.find((item) => item.id === currentChannelId) ?? channels[0];
  const channelMessages = activeChannel
    ? messages.filter((message) => message.channelId === activeChannel.id)
    : [];

  const handleCloseModal = () => {
    addChannelMutation.reset();
    renameChannelMutation.reset();
    removeChannelMutation.reset();
    closeModal();
  };

  const handleSend = (body) =>
    sendMessageMutation.mutateAsync({ body, channelId: activeChannel.id });

  const isModalPending =
    addChannelMutation.isPending ||
    renameChannelMutation.isPending ||
    removeChannelMutation.isPending;

  const modalError =
    addChannelMutation.error || renameChannelMutation.error || removeChannelMutation.error;

  return (
    <Container size="lg" py="md">
      <Grid gutter={0} h="calc(100vh - 100px)">
        <Grid.Col span={{ base: 4, md: 3 }} h="100%">
          <ChannelsList
            channels={channels}
            activeChannelId={activeChannel?.id ?? null}
            onSelect={setCurrentChannelId}
            onAdd={() => openModal("add")}
            onRename={(id) => openModal("rename", id)}
            onRemove={(id) => openModal("remove", id)}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 8, md: 9 }} h="100%">
          <MessagesBox
            channel={activeChannel}
            messages={channelMessages}
            onSend={handleSend}
            isSending={sendMessageMutation.isPending}
            sendError={sendMessageMutation.error}
          />
        </Grid.Col>
      </Grid>
      <ChannelModal
        modal={modal}
        channels={channels}
        onClose={handleCloseModal}
        onAdd={(name) => addChannelMutation.mutateAsync(name).catch(() => {})}
        onRename={(id, name) => renameChannelMutation.mutateAsync({ id, name }).catch(() => {})}
        onRemove={(id) => removeChannelMutation.mutateAsync(id).catch(() => {})}
        isPending={isModalPending}
        error={modalError}
      />
    </Container>
  );
};

export default ChatPage;
