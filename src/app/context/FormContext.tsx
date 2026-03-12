import { Person } from '@entities/person/models/person.model';
import { createContext } from 'react';

export const initialFormData: Person = {
  phone: '',
  firstName: '',
  lastName: '',
  gender: '',
  workplace: '',
  address: '',
  loanAmount: 200,
  loanPeriod: 10,
};

export interface FormContextType {
  formData: Person;
  updateFormData: (data: Partial<Person>) => void;
}

export const FormContext = createContext<FormContextType | undefined>(undefined);