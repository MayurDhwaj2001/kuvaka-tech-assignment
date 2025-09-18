import { create } from "zustand";
import { persist } from "zustand/middleware";

// Define the shape of a single message
interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: string;
  image?: string; // Optional image URL
}

// Define the shape of a single chatroom
interface Chatroom {
  id: number;
  title: string;
  messages: Message[];
}

// Define the shape of the entire store's state
interface AppState {
  chatrooms: Chatroom[];
  addChatroom: (title: string) => void;
  deleteChatroom: (id: number) => void;
  addMessage: (chatroomId: number, message: Message) => void;
}

export const useAppStore = create<AppState>()(
  // Use the 'persist' middleware to save to localStorage
  persist(
    (set) => ({
      // --- STATE ---
      chatrooms: [
        { id: 1, title: "Welcome to Gemini Clone", messages: [] },
        { id: 2, title: "React vs. Next.js", messages: [] },
      ],

      // --- ACTIONS ---
      addChatroom: (title) =>
        set((state) => ({
          chatrooms: [
            ...state.chatrooms,
            { id: Date.now(), title, messages: [] },
          ],
        })),

      deleteChatroom: (id) =>
        set((state) => ({
          chatrooms: state.chatrooms.filter((chat) => chat.id !== id),
        })),

      addMessage: (chatroomId, message) =>
        set((state) => ({
          chatrooms: state.chatrooms.map((chat) =>
            chat.id === chatroomId
              ? { ...chat, messages: [...chat.messages, message] }
              : chat
          ),
        })),
    }),
    {
      name: "gemini-clone-storage", // Name for the item in localStorage
    }
  )
);
