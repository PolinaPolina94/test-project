import { FormContext } from "@app/context/FormContext";
import { useContext } from "react";

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within FormProvider');
  }
  return context;
};