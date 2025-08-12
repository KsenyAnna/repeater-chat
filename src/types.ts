export type TAuthor = "user" | "bot";

export interface IMessage {
  id: number;
  text: string;
  author: TAuthor;
  error?: string;
}

export const AUTHOR_USER: TAuthor = "user";
export const AUTHOR_BOT: TAuthor = "bot";
