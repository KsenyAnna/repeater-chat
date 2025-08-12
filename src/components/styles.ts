import { AUTHOR_USER } from "../types";

export const styles = {
    rootPaper: {
      width: 400,
      p: 2,
      display: "flex",
      flexDirection: "column",
      gap: 1,
    },
  
    messagesPaper: {
      height: 500,
      overflowY: "auto",
      p: 1,
      bgcolor: "#fafafa",
    },
  
    messageBox: (author: string) => ({
      display: "flex",
      justifyContent: author === AUTHOR_USER ? "flex-end" : "flex-start",
      my: 0.5,
      overflow: 'hidden',
    }),
  
    messagePaper: (author: string) => ({
      maxWidth: "80%",
      p: "8px 10px",
      borderRadius: 3,
      bgcolor: author === AUTHOR_USER ? "#cfe9ff" : "#e6e6e6",
    }),
    
    sendButton: {
      textTransform: "none",
    },
};
