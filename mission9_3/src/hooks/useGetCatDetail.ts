import { useQuery } from "@tanstack/react-query";
import { getCatDetail } from "../apis/cat";
import { QUERY_KEY } from "../constants/key";

export const useGetCatDetail = (id: string | undefined) => {
    return useQuery({
        queryKey: [QUERY_KEY.cats, id],
        queryFn: () => getCatDetail(id!),
        enabled: !!id,
    });
};