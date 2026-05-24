import { useInfiniteQuery } from "@tanstack/react-query";
import { getCatComments } from "../apis/cat";

interface UseGetCatCommentsProps {
    lpId: string;
    order?: "asc" | "desc";
    limit?: number;
}

function useGetCatComments({
    lpId,
    order = "desc",
    limit = 10,
}: UseGetCatCommentsProps) {
    return useInfiniteQuery({
        queryKey: ['catComments', lpId, order],
        queryFn: ({ pageParam = 0 }) =>
            getCatComments(lpId, {
                cursor: pageParam as number,
                order,
                limit,
            }),
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            if (lastPage.data.hasNext) {
                return lastPage.data.nextCursor;
            }
            return undefined;
        },
        enabled: !!lpId,
    });
}

export default useGetCatComments;