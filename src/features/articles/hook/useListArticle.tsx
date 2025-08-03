"use client";
import { useEffect, useState } from "react";
import { IArticlesProps, IFilterArticleProps } from "../type";
import { fetchArticles } from "../api/artilces-api-repository";

export const useListArticles = (props: IFilterArticleProps) => {
  const [data, setData] = useState<IArticlesProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const getData = async () => {
    try {
      setLoading(true);
      setError(false);
      const result = await fetchArticles({
        page: props.page,
        limit: props.limit,
        sortOder: props.sortOder,
        sortBy: props.sortBy,
      });
      setData(result);
    } catch (err) {
      setError(true);
      console.error("Error fetching most popular articles:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [props.page, props.limit, props.sortOder, props.sortBy]);

  return { data, loading, error, refetch: getData };
};
