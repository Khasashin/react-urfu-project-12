import { QueryClient } from "@tanstack/react-query";
import App from "./components/App.jsx";
import useUiStore from "./store/useUiStore.js";

const init = async (socket) => {
  const queryClient = new QueryClient();

  socket.on("newMessage", (message) => {
    queryClient.setQueryData(["messages"], (old = []) => {
      if (old.some((item) => item.id === message.id)) {
        return old;
      }
      return [...old, message];
    });
  });

  socket.on("newChannel", (channel) => {
    queryClient.setQueryData(["channels"], (old = []) => {
      if (old.some((item) => item.id === channel.id)) {
        return old;
      }
      return [...old, channel];
    });
  });

  socket.on("renameChannel", (channel) => {
    queryClient.setQueryData(["channels"], (old = []) =>
      old.map((item) => (item.id === channel.id ? channel : item)),
    );
  });

  socket.on("removeChannel", ({ id }) => {
    const remaining =
      queryClient.getQueryData(["channels"])?.filter((item) => item.id !== id) ?? [];

    queryClient.setQueryData(["channels"], remaining);
    queryClient.setQueryData(["messages"], (old = []) =>
      old.filter((message) => message.channelId !== id),
    );

    const { currentChannelId, setCurrentChannelId } = useUiStore.getState();
    if (currentChannelId === id) {
      setCurrentChannelId(remaining[0]?.id ?? null);
    }
  });

  return <App queryClient={queryClient} />;
};

export default init;
