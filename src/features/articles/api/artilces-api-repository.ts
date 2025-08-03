import axios from "axios";
import {
  IArticles,
  IArticlesProps,
  ICreateArticle,
  IFilterArticleProps,
} from "../type";

export const fetchArticles = async (
  props: IFilterArticleProps
): Promise<IArticlesProps> => {
  const res = await axios.get(
    "https://test-fe.mysellerpintar.com/api/articles",
    {
      params: {
        page: props.page,
        limit: props.limit,
        sortOder: props.sortOder,
        sortBy: props.sortBy,
      },
    }
  );
  return res.data;
};

export const fetchArticleDetail = async (id: string): Promise<IArticles> => {
  const res = await axios.get(
    `https://test-fe.mysellerpintar.com/api/articles/${id}`
  );
  return res.data;
};

export const createArticle = async (body: ICreateArticle): Promise<void> => {
  const res = await axios.post(
    "https://test-fe.mysellerpintar.com/api/articles",
    {
      body: {
        title: body.title,
        content: body.content,
        categoryId: body.categoryId,
      },
    }
  );
};

export const updateArticle = async (
  id: string,
  body: ICreateArticle
): Promise<void> => {
  const res = await axios.put(
    "https://test-fe.mysellerpintar.com/api/articles",
    {
      body: {
        title: body.title,
        content: body.content,
        categoryId: body.categoryId,
      },
      params: {
        id: id,
      },
    }
  );
};

export const deleteArticle = async (id: string): Promise<void> => {
  const res = await axios.delete(
    "https://test-fe.mysellerpintar.com/api/articles",
    {
      params: {
        id: id,
      },
    }
  );
};
