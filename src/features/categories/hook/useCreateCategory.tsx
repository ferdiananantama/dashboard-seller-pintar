"use client";
import { useState } from "react";
import { createCategoryApi } from "../api/categories-api-repository";
import { ICreateCategory } from "../type";

export const useCreateCategories = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const getData = async (body: ICreateCategory) => {
    try {
      setLoading(true);
      setError(false);
      await createCategoryApi({
        name: body.name,
      });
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
