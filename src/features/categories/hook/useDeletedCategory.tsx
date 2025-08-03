"use client";
import { useState } from "react";
import {
  createCategoryApi,
  deleteCategoryApi,
  updateCategoryApi,
} from "../api/categories-api-repository";

export const useDeletedCategories = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const getData = async (id: string) => {
    try {
      setLoading(true);
      setError(false);
      await deleteCategoryApi(id);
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
