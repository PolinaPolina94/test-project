import { apiClient } from "@app/api/apiClient.ts";
import { Workplace } from "@entities/workplace/models/workplace.model.ts";

export const WorkplaceApi = {
  getWorkplaces: async (): Promise<Workplace[]> => {
    const response = await apiClient.get<Workplace[]>("/products/categories");
    return response.data;
  },
};
