export interface ReviewItem {
  id: string;
  gameId: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    name: string;
  };
}
