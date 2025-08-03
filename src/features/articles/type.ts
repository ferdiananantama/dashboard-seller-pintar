export interface IArticlesProps {
  data: IArticles[];
  total: number;
  page: number;
  limit: number;
}

export interface IArticles {
  id: string;
  userId: string;
  categoryId: string;
  title: string;
  content: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
  category: Category;
  user: User;
}

export interface Category {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
}

export interface IFilterArticleProps {
  page: number;
  limit: number;
  sortOder?: string;
  sortBy?: string;
}

export interface ICreateArticle {
  title: string;
  content: string;
  categoryId: string;
}
