import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { WORKPLACES_QUERY_KEY } from "./constants.ts";
import { WorkplaceApi } from "@entities/workplace/api/workplace.api.ts";

const useWorkplaces = () => {
  return useQuery({
    queryKey: [WORKPLACES_QUERY_KEY],
    queryFn: WorkplaceApi.getWorkplaces,
    placeholderData: keepPreviousData,
    staleTime: 120000,
  });
};

export default useWorkplaces;
