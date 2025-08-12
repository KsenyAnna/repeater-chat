import React from "react";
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
import { AUTHOR_USER } from "../types";
import { useChatLogic } from "../hooks/useChatLogic";
import { styles } from "./styles";

const Chat: React.FC = () => {
  const {
    messages,
    input,
    setInput,
    isBotTyping,
    sendMessage,
    handleKeyDown,
    messagesEndRef,
  } = useChatLogic();

  return (
    <Paper sx={styles.rootPaper} elevation={3}>
      <Typography variant="h6">Чат-бот "Повторяйка"</Typography>

      <Paper variant="outlined" sx={styles.messagesPaper}>
        {messages.map((message) => {
          const isMyMessage = message.author === AUTHOR_USER;
          const Icon = isMyMessage ? AccountCircleIcon : SmartToyIcon;

          const errorMessage = message.error;

          return (
            <Box key={message.id} sx={styles.messageBox(message.author)}>
              <Paper sx={styles.messagePaper(message.author)}>
                <Stack
                  direction="row"
                  gap={1}
                  alignItems="center"
                  mb={0.5}
                  justifyContent={isMyMessage ? "flex-end" : "flex-start"}
                >
                  <Icon
                    color={isMyMessage ? "primary" : "secondary"}
                    fontSize="small"
                  />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                  >
                    {isMyMessage ? "Вы" : "Бот"}
                  </Typography>
                </Stack>

                <Typography
                  variant="body2"
                  textAlign={isMyMessage ? "right" : "left"}
                  sx={{
                    overflowWrap: "break-word",
                  }}
                >
                  {message.text}
                </Typography>

                {errorMessage && (
                  <Typography
                    color="error"
                    fontSize={11}
                    mt={1}
                    textAlign="right"
                  >
                    {errorMessage}
                  </Typography>
                )}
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
