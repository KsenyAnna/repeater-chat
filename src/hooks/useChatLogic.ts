import { MAX_LENGTH } from "../components/consts";
import { type IMessage, AUTHOR_USER, AUTHOR_BOT } from "../types";
import React from "react";

const delay = (timeout: number) =>
    new Promise((resolve) => setTimeout(resolve, timeout));
  
export const useChatLogic = () => {
  const [messages, setMessages] = React.useState<IMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [isBotTyping, setIsBotTyping] = React.useState(false);
  const idCounterRef = React.useRef(1);
  const timeoutsRef = React.useRef<number[]>([]);
  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  React.useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, []);

  const sendMessage = React.useCallback(async () => {
    const text = input.trim();
    if (!text) return;

    if (text.length > MAX_LENGTH) {
      const errorMessage: IMessage = {
        id: idCounterRef.current++,
        text ,
        author: AUTHOR_USER,
        error: `Ошибка: сообщение не должно превышать ${MAX_LENGTH} символов`,
      };
      setMessages((prev) => [...prev, errorMessage]);
      setInput("");
      return;
    }

    const userMessage: IMessage = {
      id: idCounterRef.current++,
      text,
      author: AUTHOR_USER,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    if (!userMessage.error) {
      setIsBotTyping(true);
      await delay(1000);

      const botMessage: IMessage = {
        id: idCounterRef.current++,
        text: userMessage.text,
        author: AUTHOR_BOT,
      }
      setMessages((prev) => [...prev, botMessage]);
      setIsBotTyping(false);
    };
  }, [input]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  return {
    messages,
    input,
    setInput,
    isBotTyping,
    sendMessage,
    handleKeyDown,
    messagesEndRef,
  };
};
