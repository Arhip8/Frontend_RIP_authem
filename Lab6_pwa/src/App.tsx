import { useState } from "react";
import Header from "components/Header";
import Breadcrumbs from "components/Breadcrumbs";
import ContainerPage from "pages/ContainerPage";
import ContainersListPage from "pages/ContainersListPage";
import { Route, Routes } from "react-router-dom";
import { T_Container } from "src/modules/types.ts";
import { Container, Row } from "reactstrap";
import HomePage from "pages/HomePage";
import "./styles.css";

function App() {
  const [containers, setContainers] = useState<T_Container[]>([]);

  const [selectedContainer, setSelectedContainer] =
    useState<T_Container | null>(null);

  const [isMock, setIsMock] = useState(false);

  return (
    <div>
      <Header />
      <Container className="pt-4">
        <Row className="mb-3">
          <Breadcrumbs selectedContainer={selectedContainer} />
        </Row>
        <Row>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/containers/"
              element={
                <ContainersListPage
                  containers={containers}
                  setContainers={setContainers}
                  isMock={isMock}
                  setIsMock={setIsMock}
                />
              }
            />
            <Route
              path="/containers/:id"
              element={
                <ContainerPage
                  selectedContainer={selectedContainer}
                  setSelectedContainer={setSelectedContainer}
                  isMock={isMock}
                  setIsMock={setIsMock}
                />
              }
            />
          </Routes>
        </Row>
      </Container>
    </div>
  );
}

export default App;
