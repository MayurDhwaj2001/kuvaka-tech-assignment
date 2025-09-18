"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import Message from "@/components/chat/Message"; // Import new component
import Skeleton from "@/components/ui/Skeleton"; // Import skeleton

// Define the Message type
type MessageType = {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: string;
  image?: string;
};

export default function ChatPage() {
  const params = useParams();
  const chatId = parseInt(params.id as string, 10);

  const { chatrooms, addMessage } = useAppStore();
  const currentChat = chatrooms.find((c) => c.id === chatId);

  const [newMessage, setNewMessage] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChat?.messages, isTyping]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string); // Set base64 preview
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === "" && !imagePreview) return;

    const userMessage: MessageType = {
      id: Date.now(),
      text: newMessage,
      image: imagePreview || undefined,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    addMessage(chatId, userMessage);
    setNewMessage("");
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = ""; // Reset file input

    setIsTyping(true);
    setTimeout(() => {
      const aiResponse: MessageType = {
        id: Date.now() + 1,
        text: `This is a simulated response.`,
        sender: "ai",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      addMessage(chatId, aiResponse);
      setIsTyping(false);
    }, 2000);
  };

  if (!currentChat) {
    return (
      <div className="flex items-center justify-center h-full">
        Select a chat to begin.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      <header className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold">{currentChat.title}</h2>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {currentChat.messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <div className="flex items-end gap-2 justify-start">
            <Skeleton className="w-16 h-8" />
            <Skeleton className="w-48 h-12" />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        {imagePreview && (
          <div className="mb-2 relative w-fit">
            <img
              src={imagePreview}
              alt="Preview"
              className="h-24 w-24 object-cover rounded"
            />
            <button
              onClick={() => setImagePreview(null)}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
            >
              &times;
            </button>
          </div>
        )}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            id="file-upload"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 border rounded-md"
          >
            📎
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 p-2 border rounded-md bg-gray-100 dark:bg-gray-800 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
