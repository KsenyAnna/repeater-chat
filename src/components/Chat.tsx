import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

type Message = {
  id: number;
  text: string;
  author: "user" | "bot";
};

const styles = {
  rootPaper: {
    width: 360,
    p: 2,
    display: "flex",
    flexDirection: "column",
    gap: 1,
  },
  messagesPaper: {
    height: 400,
    overflowY: "auto",
    p: 1,
    bgcolor: "#fafafa",
  },
  messageBox: (author: string) => ({
    display: "flex",
    justifyContent: author === "user" ? "flex-end" : "flex-start",
    my: 0.5,
  }),
  messagePaper: (author: string) => ({
    maxWidth: "80%",
    p: "8px 10px",
    borderRadius: 3,
    bgcolor: author === "user" ? "#cfe9ff" : "#e6e6e6",
  }),
  sendButton: {
    textTransform: "none",
  },
};

const delay = (timeout: number) =>
  new Promise((resolve) => setTimeout(resolve, timeout));

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const idCounterRef = useRef(1);
  const [isBotTyping, setIsBotTyping] = useState<boolean>(false);
  const timeoutsRef = useRef<number[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, []);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: idCounterRef.current++,
      text,
      author: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsBotTyping(true);

    await delay(1000);

    const botMessage: Message = {
      id: idCounterRef.current++,
      text: userMessage.text,
      author: "bot",
    };
    setMessages((prev) => [...prev, botMessage]);
    setIsBotTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Paper sx={styles.rootPaper} elevation={3}>
      <Typography variant="h6">Чат-бот "Повторяйка"</Typography>

      <Paper variant="outlined" sx={styles.messagesPaper}>
        {messages.map((message) => {
          const Icon =
            message.author === "user" ? AccountCircleIcon : SmartToyIcon;

          return (
            <Box key={message.id} sx={styles.messageBox(message.author)}>
              <Icon
                color={message.author === "user" ? "primary" : "secondary"}
                fontSize="small"
              />
              <Paper sx={styles.messagePaper(message.author)}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  mb={0.5}
                >
                  {message.author === "user" ? "Вы" : "Бот"}
                </Typography>
                <Typography variant="body2">{message.text}</Typography>
              </Paper>
            </Box>
          );
        })}

        {isBotTyping && (
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Бот печатает...
          </Typography>
        )}

        <div ref={messagesEndRef} />
      </Paper>

      <Stack direction="row" spacing={1} mt={1}>
        <TextField
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Введите сообщение..."
          size="small"
          fullWidth
        />
        <Button
          variant="contained"
          onClick={sendMessage}
          disabled={!input.trim()}
          sx={styles.sendButton}
        >
          Отправить
        </Button>
      </Stack>
    </Paper>
  );
};

export default Chat;
