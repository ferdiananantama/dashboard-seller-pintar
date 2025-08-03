"use client";
import { useModal } from "@/hooks/use-modal";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import { useUpdateArticle } from "../../hook/useUpdateArticle";
import { useArticleDetail } from "../../hook/useArticleDetail";
import { ICreateArticle } from "../../type";

export default function useModalEditArticle() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") as string;

  const {
    isOpen: isOpenConfirm,
    closeModal,
    openModal: openModalConfirm,
  } = useModal();

  //Api's
  const apiRepo = useUpdateArticle();
  const detail = useArticleDetail(id as string);

  const {
    watch,
    register,
    getValues,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<ICreateArticle>({
    values: {
      categoryId: detail.data?.categoryId || "",
      title: detail.data?.title || "",
      content: detail.data?.content || "",
    },
  });

  const [loadingData, setLoadingData] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const onClickConfirm = (data: any, onSuccess?: () => void) => {
    if (onSuccess) {
      onSuccess();
    }

    openModalConfirm();
  };

  const onSubmit = async () => {
    setLoadingData(true);
    try {
      const payload = {
        categoryId: getValues("categoryId"),
        title: getValues("title"),
        content: getValues("content"),
      };

      await apiRepo.action(id, payload);
      toast.success("Data berhasil ditambahkan");
    } catch (error: any) {
      toast.error(error.response.data.message);
      setErrorMessage(error.response.data.message);
      setLoadingData(false);
      closeModal();
    } finally {
      setLoadingData(false);
      reset();
      closeModal();
    }
  };

  return {
    loadingData,
    errorMessage,

    onSubmit,
    register,
    handleSubmit,
    setValue,
    watch,
    errors,
    control,

    onClickConfirm,
    isOpenConfirm,
    closeModal,
    openModalConfirm,
  };
}
