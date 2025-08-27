import { BaseForm } from "../form/form";
import { Row, Col, Card, Typography } from "antd";

const { Title, Paragraph } = Typography;

export const FormLayout = () => {
  return (
    <>
      <Row justify="center" style={{ textAlign: "center", marginBottom: 40 }}>
        <Col span={24}>
          <img
            src="/Helibox.png"
            alt="HeliBox Logo"
            style={{ width: 150, marginBottom: 20 }}
          />
          <Title>Willkommen bei HeliBox</Title>
          <Paragraph>Ihre modulare Lösung für flexible Lieferungen.</Paragraph>
        </Col>
      </Row>
      <Row justify="center">
        <Col xs={24} md={12}>
          <Card title="Kontaktformular mit digitaler Signatur">
            <BaseForm />
          </Card>
        </Col>
      </Row>
    </>
  );
};
