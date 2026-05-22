export type NumberStatus =
  | "available"
  | "reserved"
  | "paid";

export interface RaffleNumber {
   id?: string;
  number: string;
  status: NumberStatus;
  owner?: string;
}