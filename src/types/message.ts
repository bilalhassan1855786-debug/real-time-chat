export type Message = {
  id: number;
  user: string;
  text: string;
  time: string;
  mine?: boolean;
};