import { create } from "zustand";

interface ChatRoom {
  isOpen: boolean;
  isChatDetailsOpen: boolean;
  openChatRoom: () => void;
  closeChatRoom: () => void;
  openChardetails: () => void;
}
export const useChatBot = create<ChatRoom>((set) => ({
  isOpen: false,
  isChatDetailsOpen: false,
  openChatRoom: () =>
    set((state) => ({
      isOpen: !state.isOpen,
      isChatDetailsOpen: false,
    })),
  closeChatRoom: () =>
    set(() => ({
      isOpen: false,
      isChatDetailsOpen: false,
    })),
  openChardetails: () => set((state) => ({ isChatDetailsOpen: true })),
}));
