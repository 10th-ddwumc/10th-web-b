import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCat, patchCat } from "../apis/cat";
import type { Tag } from "../types/cat";
import { X, Upload, Plus, Trash2, Disc } from "lucide-react";
import { uploadImage } from "../apis/upload";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../features/modal/modalSlice";
import type { RootState } from "../store/index";
import { QUERY_KEY } from "../constants/key";

const PostModal = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { data: initialData } = useSelector((state: RootState) => state.modal);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<any>({
    defaultValues: {
      title: initialData?.title || "",
      content: initialData?.content || "",
      thumbnail: initialData?.thumbnail || "",
      tags: initialData?.tags?.map((t: Tag) => t.name).join(", ") || "",
      published: initialData?.published ?? true,
    },
  });

  const thumbnail = watch("thumbnail");

  const mutation = useMutation({
    mutationFn: (data: any) => {
      const body = {
        ...data,
        tags: data.tags.split(",").map((t: string) => t.trim()).filter(Boolean),
      };
      if (initialData) {
        return patchCat(initialData.id.toString(), body);
      }
      return postCat(body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.cats] });
      if (initialData) {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY.cats, initialData.id.toString()] });
      }
      dispatch(closeModal());
      reset();
    },
    onError: (error: any) => {
      console.error("Mutation Error:", error);
      const message = error.response?.data?.message || "문제가 발생했습니다.";
      alert(message);
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      console.log("Uploading image:", file.name);
      const imageUrl = await uploadImage(file);
      console.log("Upload success:", imageUrl);
      setValue("thumbnail", imageUrl);
    } catch (error: any) {
      console.error("Upload Error:", error);
      alert("이미지 업로드에 실패했습니다. (서버 연결 확인 필요)");
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
      dispatch(closeModal());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={handleClose} 
      />
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Disc className="text-blue-600" />
            {initialData ? "음반 정보 수정" : "새 음반 등록"}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="p-6 overflow-y-auto max-h-[80vh]">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">커버 이미지</label>
              <div className="relative group aspect-video bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 overflow-hidden flex flex-col items-center justify-center transition-all hover:border-blue-400 hover:bg-blue-50/30">
                {thumbnail ? (
                  <>
                    <img src={thumbnail} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <label className="p-3 bg-white text-gray-900 rounded-xl font-bold cursor-pointer hover:bg-gray-100 transition-colors">
                        <Upload size={20} className="inline mr-2" />
                        변경
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                      <button 
                        type="button"
                        onClick={() => setValue("thumbnail", "")}
                        className="p-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-3">
                    <div className="p-4 bg-white rounded-2xl shadow-sm">
                      <Upload className="text-blue-600" size={32} />
                    </div>
                    <span className="font-bold text-gray-500">
                      {isUploading ? "업로드 중..." : "클릭하여 이미지 업로드"}
                    </span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                )}
              </div>
              <input type="hidden" {...register("thumbnail", { required: "이미지를 등록해주세요." })} />
              {errors.thumbnail && <p className="text-red-500 text-xs mt-1 font-bold">{errors.thumbnail.message as string}</p>}
            </div>

            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">제목</label>
                <input
                  {...register("title", { required: "제목을 입력해주세요." })}
                  className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium"
                  placeholder="음반 제목을 입력하세요"
                />
                {errors.title && <p className="text-red-500 text-xs mt-1 font-bold">{errors.title.message as string}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">설명</label>
                <textarea
                  {...register("content", { required: "내용을 입력해주세요." })}
                  className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all min-h-[120px] font-medium"
                  placeholder="음반에 대한 설명을 입력하세요"
                />
                {errors.content && <p className="text-red-500 text-xs mt-1 font-bold">{errors.content.message as string}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">태그</label>
                <div className="relative">
                    <Plus className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                    {...register("tags")}
                    className="w-full p-4 pl-12 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium"
                    placeholder="태그를 입력하세요 (쉼표로 구분)"
                    />
                </div>
                <p className="text-gray-400 text-[10px] mt-2 ml-1 font-bold">#POP, #ROCK, #JAZZ 등</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-black hover:bg-gray-200 transition-all"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={mutation.isPending || isUploading}
              className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:bg-gray-300"
            >
              {mutation.isPending ? "저장 중..." : initialData ? "수정하기" : "등록하기"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostModal;
