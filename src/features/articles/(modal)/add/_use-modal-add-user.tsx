import { useModal } from "@/hooks/use-modal";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ICreateArticle } from "../../type";
import { useCreateArticle } from "../../hook/useCreateArticle";

export default function useModalAddArticle() {
  const {
    isOpen: isOpenConfirm,
    closeModal,
    openModal: openModalConfirm,
  } = useModal();

  const {
    watch,
    register,
    setValue,
    getValues,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ICreateArticle>({
    values: {
      categoryId: "",
      title: "",
      content: "",
    },
  });

  //Api's
  const apiRepo = useCreateArticle();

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
      await apiRepo.action(payload);

      toast.success("Data berhasil ditambahkan");
    } catch (error: any) {
      setErrorMessage(error.response.data.message);
      toast.error(error.response.data.message);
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
    onClickConfirm,
    register,
    handleSubmit,
    watch,
    setValue,
    errors,
    control,

    isOpenConfirm,
    closeModal,
    openModalConfirm,
  };
}
