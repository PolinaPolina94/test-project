import type { Rule } from "antd/es/form";

export const FormRules = {
  required: (message: string): Rule => ({
    required: true,
    message,
  }),

  phoneFormat: (message = "Неверный формат телефона (0XXX XXX XXX)"): Rule => ({
    type: "string",
    pattern: /^0\d{3} \d{3} \d{3}$/,
    message,
  }),
};