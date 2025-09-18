"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import toast from "react-hot-toast";
import { useDebounce } from "@/hooks/useDebounce"; // Import the hook
import ThemeToggle from "./ThemeToggle"; // Import the toggle

export default function Sidebar() {
  const { chatrooms, addChatroom } = useAppStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredChats, setFilteredChats] = useState(chatrooms);

  // Use the debounced search term for filtering
  const debouncedSearchTerm = useDebounce(searchTerm, 300); // 300ms delay

  useEffect(() => {
    // This effect now runs only when the debounced term changes
    if (debouncedSearchTerm) {
      setFilteredChats(
        chatrooms.filter((chat) =>
          chat.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
        )
      );
    } else {
      setFilteredChats(chatrooms);
    }
  }, [debouncedSearchTerm, chatrooms]);

  const handleCreateChat = () => {
    const title = prompt("Enter a title for the new chat:");
    if (title && title.trim() !== "") {
      addChatroom(title.trim());
      toast.success(`Chat "${title.trim()}" created!`);
    }
  };

  return (
    <div className="w-80 h-full bg-gray-100 dark:bg-gray-800 p-4 flex flex-col border-r border-gray-200 dark:border-gray-700">
      <h1 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        Your Chats
      </h1>

      <button
        onClick={handleCreateChat}
        className="w-full mb-2 p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        + New Chat
      </button>

      <input
        type="text"
        placeholder="Search chats..."
        className="w-full p-2 mb-4 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <nav className="flex-1 overflow-y-auto">
        {filteredChats.length > 0 ? (
          <ul>
            {filteredChats.map((chat) => (
              <li key={chat.id} className="mb-2">
                <Link
                  href={`/dashboard/chat/${chat.id}`}
                  className="block p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  {chat.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 mt-4">No chats found.</p>
        )}
      </nav>

      <div className="mt-auto">
        <ThemeToggle />
      </div>
    </div>
  );
}
