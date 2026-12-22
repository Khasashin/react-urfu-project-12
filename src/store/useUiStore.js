import { createStore } from "zustand/vanilla";

const createUiStore = () =>
  createStore((set) => ({
    currentChannelId: null,
    modal: { type: null, channelId: null },
    setCurrentChannelId: (id) => set({ currentChannelId: id }),
    openModal: (type, channelId = null) => set({ modal: { type, channelId } }),
    closeModal: () => set({ modal: { type: null, channelId: null } }),
  }));

export default createUiStore;
