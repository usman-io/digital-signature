import SignatureCanvas from "react-signature-canvas";
import { Form, Button, Input } from "antd";
import { useFormSingleton } from "./hooks/use-form-singelton";

export const BaseForm = () => {
  const {
    form,
    loading,
    isFormValid,
    sigCanvas,
    checkFormValidity,
    handleSubmit,
  } = useFormSingleton();
  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      onValuesChange={checkFormValidity}
    >
      <Form.Item
        name="name"
        label="Vollständiger Name"
        rules={[{ required: true, message: "Bitte geben Sie Ihren Namen ein" }]}
      >
        <Input placeholder="Geben Sie Ihren vollständigen Namen ein" />
      </Form.Item>

      <Form.Item
        name="email"
        label="E-Mail"
        rules={[
          { required: true, message: "Bitte geben Sie Ihre E-Mail ein" },
          { type: "email", message: "Bitte geben Sie eine gültige E-Mail ein" },
        ]}
      >
        <Input placeholder="Geben Sie Ihre E-Mail ein" />
      </Form.Item>

      <Form.Item name="message" label="Nachricht">
        <Input.TextArea rows={3} placeholder="Geben Sie Ihre Nachricht ein" />
      </Form.Item>

      <Form.Item label="Digitale Signatur" required>
        <SignatureCanvas
          ref={sigCanvas}
          penColor="black"
          onEnd={checkFormValidity}
          canvasProps={{
            width: 650,
            height: 200,
            className: "sigCanvas",
            style: { border: "1px solid #ccc", borderRadius: 6 },
          }}
        />
        <Button
          type="link"
          onClick={() => {
            sigCanvas.current.clear();
            checkFormValidity();
          }}
          style={{ marginTop: 5 }}
        >
          Unterschrift löschen
        </Button>
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          block
          disabled={!isFormValid}
        >
          Absenden
        </Button>
      </Form.Item>
    </Form>
  );
};
