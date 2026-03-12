import React, { type ReactNode, useState } from "react";
import { FormContext, initialFormData } from "./FormContext.tsx";
import { Person } from "@entities/person/models/person.model.ts";

export const FormProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [formData, setFormData] = useState<Person>(initialFormData);

  const updateFormData = (data: Partial<Person>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData }}>
      {children}
    </FormContext.Provider>
  );
};
