import { useContext } from "react";
import { FormContext } from "./form-provider";

export const useFormSingleton = () => {
  const ctx = useContext(FormContext);
  if (!ctx) {
    throw new Error(
      "useFormSingleton muss innerhalb von FormProvider verwendet werden"
    );
  }
  return ctx;
};
