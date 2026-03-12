import { Person } from "@entities/person/models/person.model";
import { LoanDto } from "../dto/loan.dto";
import { apiClient } from "@app/api/apiClient.ts";

export const LoanApi = {
  submit: async (data: Person): Promise<LoanDto> => {
    const payload = { title: `${data.firstName} ${data.lastName}` };
    const response = await apiClient.post<LoanDto>("/products/add", payload);
    return response.data;
  },
};
