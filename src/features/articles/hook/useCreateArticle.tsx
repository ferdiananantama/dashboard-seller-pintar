"use client";
import { useState } from "react";
import { ICreateArticle } from "../type";
import { createArticle } from "../api/artilces-api-repository";

export const useCreateArticle = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const getData = async (body: ICreateArticle) => {
    try {
      setLoading(true);
      setError(false);
      await createArticle(body);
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
