import * as React from "react";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { T_Container } from "src/modules/types.ts";
import { Button, Col, Container, Row } from "reactstrap";
import { ContainerMocks } from "src/modules/mocks.ts";
import mockImage from "assets/mock.png";
import { useSelector, useDispatch } from "react-redux";
import { add_to_transportation } from "src/app/transportationsSlice";
import type { RootState } from "../../app/store";

type Props = {
  selectedContainer: T_Container | null;
  setSelectedContainer: React.Dispatch<
    React.SetStateAction<T_Container | null>
  >;
  isMock: boolean;
  setIsMock: React.Dispatch<React.SetStateAction<boolean>>;
};

const ContainerPage = ({
  selectedContainer,
  setSelectedContainer,
  isMock,
  setIsMock,
}: Props) => {
  const { id } = useParams<{ id: string }>();

  const fetchData = async () => {
    try {
      const response = await fetch(`/api/containers/${id}`);
      const data = await response.json();
      setSelectedContainer(data);
    } catch {
      createMock();
    }
  };

  const dispatch = useDispatch();
  const { token } = useSelector((state: RootState) => state.authSlice);

  const addCont = async (e) => {
    e.preventDefault();
    await dispatch(add_to_transportation(selectedContainer, token));
  };

  const createMock = () => {
    setIsMock(true);
    setSelectedContainer(
      ContainerMocks.find(
        (container) => container?.id == parseInt(id as string)
      ) as T_Container
    );
  };

  useEffect(() => {
    if (!isMock) {
      fetchData();
    } else {
      createMock();
    }

    return () => setSelectedContainer(null);
  }, []);

  if (!selectedContainer) {
    return <div></div>;
  }

  return (
    <Container>
      <Row>
        <Col md="6">
          <img
            alt=""
            src={isMock ? (mockImage as string) : selectedContainer.image}
            className="w-100"
          />
        </Col>
        <Col md="6">
          <h1 className="mb-3">{selectedContainer.name}</h1>
          <p className="fs-5">Описание: {selectedContainer.description}</p>
          <p className="fs-5">Вес: {selectedContainer.weight} т</p>
          <p className="fs-5">Дата: {selectedContainer.date}</p>
          <p className="fs-5">Цена: {selectedContainer.price} т.р.</p>
          <Button onClick={addCont}>Добавить</Button>
        </Col>
      </Row>
    </Container>
  );
};

export default ContainerPage;
