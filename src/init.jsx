import * as Sentry from "@sentry/react";
import { QueryClient } from "@tanstack/react-query";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import App from "./components/App.jsx";
import resources from "./locales/index.js";
import useUiStore from "./store/useUiStore.js";

const init = async (socket) => {
  const i18n = i18next.createInstance();
  await i18n.use(initReactI18next).init({
    resources,
    lng: "ru",
    fallbackLng: "ru",
    interpolation: {
      escapeValue: false,
    },
  });

  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (typeof window !== "undefined" && dsn) {
    Sentry.init({
      dsn,
      environment: import.meta.env.MODE,
    });
  }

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

  return (
    <Sentry.ErrorBoundary fallback={<p>{i18n.t("errors.unexpected")}</p>}>
      <I18nextProvider i18n={i18n}>
        <App queryClient={queryClient} />
      </I18nextProvider>
    </Sentry.ErrorBoundary>
  );
};

export default init;
