"use client";
import { useState } from "react";
import { updateArticle } from "../api/artilces-api-repository";
import { ICreateArticle } from "../type";

export const useUpdateArticle = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const getData = async (id: string, body: ICreateArticle) => {
    try {
      setLoading(true);
      setError(false);
      await updateArticle(id, body);
    } catch (err) {
      setError(true);
      console.error("Error fetching most popular articles:", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    action: getData,
  };
};
