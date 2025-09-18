"use client";

import toast from "react-hot-toast";

// Define the shape of the message prop
interface MessageProps {
  message: {
    id: number;
    text: string;
    sender: "user" | "ai";
    timestamp: string;
    image?: string; // Optional: for base64 or preview URLs
  };
}

export default function Message({ message }: MessageProps) {
  const isUser = message.sender === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div
      className={`flex items-end gap-2 group ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* Show copy button for AI messages on hover */}
      {!isUser && (
        <button
          onClick={handleCopy}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          📋
        </button>
      )}

      <div
        className={`max-w-md p-3 rounded-lg ${
          isUser
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
        }`}
      >
        {/* Render the image if it exists */}
        {message.image && (
          <img
            src={message.image}
            alt="Uploaded content"
            className="rounded-md mb-2 max-w-xs"
          />
        )}
        <p>{message.text}</p>
        <span className="text-xs opacity-70 mt-1 block text-right">
          {message.timestamp}
        </span>
      </div>

      {/* Show copy button for user messages on hover */}
      {isUser && (
        <button
          onClick={handleCopy}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          📋
        </button>
      )}
    </div>
  );
}
