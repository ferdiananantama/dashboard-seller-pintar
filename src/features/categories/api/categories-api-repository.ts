import axios from "axios";
import {
  ICategory,
  ICategoryProps,
  ICreateCategory,
  IFilterCategory,
} from "../type";

export const fetchCategoriesApi = async (
  props: IFilterCategory
): Promise<ICategoryProps> => {
  const res = await axios.get(
    "https://test-fe.mysellerpintar.com/api/categories",
    {
      params: {
        search: props.search,
        page: props.page,
        limit: props.limit,
      },
    }
  );
  return res.data;
};

export const fetchCategoriyDetailApi = async (
  id: string
): Promise<ICategory> => {
  const res = await axios.get(
    `https://test-fe.mysellerpintar.com/api/categories/${id}`
  );
  return res.data;
};

export const createCategoryApi = async (
  body: ICreateCategory
): Promise<void> => {
  const res = await axios.post(
    "https://test-fe.mysellerpintar.com/api/categories",
    {
      body: {
        name: body.name,
      },
    }
  );
};

export const updateCategoryApi = async (
  id: string,
  body: ICreateCategory
): Promise<void> => {
  const res = await axios.put(
    "https://test-fe.mysellerpintar.com/api/categories",
    {
      body: {
        name: body.name,
      },
      params: {
        id: id,
      },
    }
  );
};

export const deleteCategoryApi = async (id: string): Promise<void> => {
  const res = await axios.delete(
    "https://test-fe.mysellerpintar.com/api/categories",
    {
      params: {
        id: id,
      },
    }
  );
};
