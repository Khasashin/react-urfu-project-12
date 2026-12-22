import { Alert, Center, Container, Grid, Loader } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchChannels, fetchMessages } from "../api/chat.js";
import { HttpError } from "../api/client.js";
import ChannelsList from "../components/ChannelsList.jsx";
import MessagesBox from "../components/MessagesBox.jsx";
import useAuthStore from "../store/useAuthStore.js";
import useUiStore from "../store/useUiStore.js";

const ChatPage = () => {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const currentChannelId = useUiStore((state) => state.currentChannelId);
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);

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

  const error = channelsQuery.error || messagesQuery.error;

  useEffect(() => {
    if (error instanceof HttpError && error.status === 401) {
      logout();
    }
  }, [error, logout]);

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
          Ошибка загрузки данных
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

  return (
    <Container size="lg" py="md">
      <Grid gutter={0} h="calc(100vh - 100px)">
        <Grid.Col span={{ base: 4, md: 3 }} h="100%">
          <ChannelsList
            channels={channels}
            activeChannelId={activeChannel?.id ?? null}
            onSelect={setCurrentChannelId}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 8, md: 9 }} h="100%">
          <MessagesBox channel={activeChannel} messages={channelMessages} />
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default ChatPage;
