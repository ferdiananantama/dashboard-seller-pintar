"use client";
import Image from "next/image";
import { useListArticles } from "./hook/useListArticle";
import SkeletonCard from "@/components/SkeletonCard";
import { PaginationView } from "@/components/PaginationView";
import { useRouter, useSearchParams } from "next/navigation";
import ModalAddArticle from "./(modal)/add";
import { useModal } from "@/hooks/use-modal";
import ModalEditArticle from "./(modal)/edit";
import ModalConfirm from "@/components/modals/modal-confirm";
import { Button } from "@/components/ui/button";
import { Edit3Icon, Trash } from "lucide-react";
import { useDeletedArticle } from "./hook/useDeletedArtcile";

export default function ArticleView() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const {
    isOpen: isOpenModalAdd,
    closeModal: closeModalAdd,
    openModal: openModalAdd,
  } = useModal();

  const {
    isOpen: isOpenModalEdit,
    closeModal: closeModalEdit,
    openModal: openModalEdit,
  } = useModal();

  const {
    isOpen: isOpenModalDelete,
    closeModal: closeModalDelete,
    openModal: openModalDelete,
  } = useModal();

  //Api's
  const deleted = useDeletedArticle();
  const data = useListArticles({
    limit: 6,
    page: Number(searchParams.get("page")) || 1,
  });

  const onClickEdit = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("id", id);
    const queryString = params.toString();

    router.push(`?${queryString}`);
    openModalEdit();
  };

  const onClickDelete = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("id", id);
    const queryString = params.toString();

    router.push(`?${queryString}`);
    openModalDelete();
  };

  return (
    <>
      <div title="Featured Articles">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
          <h2 className="text-[#0c151d] text-xl font-semibold leading-tight tracking-[-0.015em] mb-0">
            All Articles
          </h2>
          <Button
            onClick={openModalAdd}
            className="h-11 sm:h-12 rounded-lg bg-blue-500 hover:bg-blue-600 text-sm px-4"
          >
            Add Article
          </Button>
        </div>
        <div className="flex flex-col gap-5">
          {data.loading ? (
            <SkeletonCard />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.data?.data.map((article, index) => {
                const imageUrl = article.imageUrl || "";
                return (
                  <div
                    key={index}
                    className="flex flex-col gap-2 p-3 sm:p-4 border rounded-lg h-full bg-white"
                  >
                    {imageUrl ? (
                      <Image
                        width={300}
                        height={200}
                        src={imageUrl}
                        alt={article.title}
                        className="w-full h-[200px] rounded-md object-cover hover:scale-105 transition-all"
                      />
                    ) : (
                      <div className="bg-gray-200 h-[200px] rounded-md object-cover flex items-center justify-center text-sm text-gray-500">
                        No Image
                      </div>
                    )}

                    <h3 className="text-[#0c151d] text-base font-medium mt-2 line-clamp-2">
                      {article.title || "-"}
                    </h3>

                    <div className="text-[#4574a1] text-sm mt-1 line-clamp-2">
                      {article.content || "-"}
                    </div>

                    <div className="flex justify-between items-center mt-auto pt-2">
                      <div className="text-gray-500 text-xs italic">
                        {article.user.username || "By Unknown"}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          onClick={() => onClickEdit(article.id)}
                          className="p-0 rounded-sm bg-yellow-500"
                          size="sm"
                        >
                          <Edit3Icon size={24} />
                        </Button>
                        <Button
                          onClick={() => onClickDelete(article.id)}
                          className="p-0 rounded-sm bg-red-500"
                          size="sm"
                        >
                          <Trash size={24} />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <PaginationView
            page={Number(data.data?.page)}
            limit={Number(data.data?.limit)}
            total={Number(data.data?.total)}
          />
        </div>
      </div>

      <ModalAddArticle
        closeModal={closeModalAdd}
        onSuccess={() => data.refetch()}
        isOpen={isOpenModalAdd}
      />
      <ModalEditArticle
        isOpen={isOpenModalEdit}
        closeModal={closeModalEdit}
        onSuccess={() => data.refetch()}
      />
      <ModalConfirm
        isOpen={isOpenModalDelete}
        onClose={closeModalDelete}
        onConfirm={() => {
          deleted.action(searchParams.get("id") as string);
          data.refetch();
        }}
        title="Are you sure delete this article?"
        description="This action cannot be undone."
      />
    </>
  );
}
