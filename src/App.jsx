import { Toaster } from "react-hot-toast";
import HomePage from "./components/templates/HomePage";
import Layout from "./layouts/Layout";

function App() {
  return (
    <Layout>
      <HomePage />
      <Toaster />
    </Layout>
  );
}

export default App;
