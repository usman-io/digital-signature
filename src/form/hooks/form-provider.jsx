import { createContext, useRef, useState } from "react";
import { Form } from "antd";
import { toast } from "react-toastify";

const FormContext = createContext(null);

export const FormProvider = ({ children }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const sigCanvas = useRef();

  const checkFormValidity = () => {
    const values = form.getFieldsValue();
    const signatureEmpty = sigCanvas.current?.isEmpty?.() ?? true;
    const emailValid =
      values.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);

    setIsFormValid(!!(values.name && emailValid && !signatureEmpty));
  };

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      const signature = sigCanvas.current.getCanvas().toDataURL("image/png");
      const submission = {
        ...values,
        signature,
        date: new Date().toISOString(),
      };

      await fetch("http://localhost:5001/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      toast.success("Formular erfolgreich eingereicht!");
      form.resetFields();
      sigCanvas.current.clear();
      setIsFormValid(false);
    } catch (error) {
      console.error(error);
      toast.error("Fehler beim Einreichen des Formulars");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContext.Provider
      value={{
        form,
        loading,
        isFormValid,
        sigCanvas,
        checkFormValidity,
        handleSubmit,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

// 👇 Export context so it can be imported in the hook file
export { FormContext };
