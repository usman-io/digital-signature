import { Layout, Typography } from "antd";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FormLayout } from "./dashboard/form-layout";

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <ToastContainer position="top-right" autoClose={3000} />
      <Header style={{ background: "#001529" }}>
        <Title level={2} style={{ color: "#fff", margin: 0 }}>
          HeliBox
        </Title>
      </Header>
      <Content style={{ padding: "50px" }}>
        <FormLayout />
      </Content>
      <Footer style={{ textAlign: "center" }}>
        © {new Date().getFullYear()} HeliBox
      </Footer>
    </Layout>
  );
}

export default App;
