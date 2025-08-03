export interface ICategoryProps {
  data: ICategory[];
  totalData: number;
  currentPage: number;
  totalPages: number;
}

export interface ICategory {
  id: string;
  name: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface IFilterCategory {
  search?: string;
  page?: number;
  limit?: number;
}

export interface ICreateCategory {
  name: string;
}
