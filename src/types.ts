export type Filter = 'all' | 'open' | 'bought';

export type ShoppingItem = {
  id: string;
  name: string;
  bought: boolean;
  createdAt: string;
};
