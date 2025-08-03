"use client";
import { useState } from "react";
import { deleteArticle } from "../api/artilces-api-repository";

export const useDeletedArticle = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const getData = async (id: string) => {
    try {
      setLoading(true);
      setError(false);
      await deleteArticle(id);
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
