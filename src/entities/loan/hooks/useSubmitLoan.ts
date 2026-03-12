import { useMutation } from "@tanstack/react-query";
import { Person } from "@entities/person/models/person.model";
import { LoanDto } from "../dto/loan.dto";
import { LoanApi } from "@entities/loan/api/loan.api.ts";

export const useSubmitLoan = () => {
  return useMutation<LoanDto, Error, Person>({
    mutationFn: LoanApi.submit,
    onSuccess: (data) => {
      console.log("Application submitted successfully:", data);
    },
    onError: (error) => {
      console.error("Failed to submit application:", error);
    },
  });
};
