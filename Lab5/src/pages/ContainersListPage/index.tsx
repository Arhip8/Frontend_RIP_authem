import { Button, Col, Container, Form, Input, Row } from "reactstrap";
import { T_Container } from "src/modules/types.ts";
import ContainerCard from "components/ContainerCard";
import { ContainerMocks } from "src/modules/mocks.ts";
import { FormEvent, useEffect } from "react";
import * as React from "react";
import moment from "moment";

type Props = {
  containers: T_Container[];
  setContainers: React.Dispatch<React.SetStateAction<T_Container[]>>;
  isMock: boolean;
  setIsMock: React.Dispatch<React.SetStateAction<boolean>>;
  containerName: string;
  setContainerName: React.Dispatch<React.SetStateAction<string>>;
  containerMinPrice: number;
  setContainerMinPrice: React.Dispatch<React.SetStateAction<number>>;
  containerMaxPrice: number;
  setContainerMaxPrice: React.Dispatch<React.SetStateAction<number>>;
  containerMinDate: string;
  setContainerMinDate: React.Dispatch<React.SetStateAction<string>>;
  containerMaxDate: string;
  setContainerMaxDate: React.Dispatch<React.SetStateAction<string>>;
};

const ContainersListPage = ({
  containers,
  setContainers,
  isMock,
  setIsMock,
  containerName,
  setContainerName,
  containerMinPrice,
  setContainerMinPrice,
  containerMaxPrice,
  setContainerMaxPrice,
  containerMinDate,
  setContainerMinDate,
  containerMaxDate,
  setContainerMaxDate,
}: Props) => {
  const fetchData = async () => {
    try {
      const response = await fetch(
        `/api/containers/?container_name=${containerName.toLowerCase()}&min_price=${containerMinPrice}`
      );
      const data = await response.json();
      setContainers(data.containers);
      setIsMock(false);
    } catch {
      createMocks();
    }
  };

  const createMocks = () => {
    setIsMock(true);
    const mindate = moment(containerMinDate);
    const maxdate = moment(containerMaxDate);
    console.log(mindate, maxdate);
    setContainers(
      ContainerMocks.filter(
        (container) =>
          (!containerMinDate || mindate.diff(container.date) <= 0) &&
          (!containerMaxDate || maxdate.diff(container.date) >= 0) &&
          containerMinPrice <= container.price &&
          (!containerMaxPrice || container.price <= containerMaxPrice) &&
          container.name.toLowerCase().includes(containerName.toLowerCase())
      )
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isMock) {
      createMocks();
    } else {
      await fetchData();
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container>
      <Row className="mb-5">
        <Col md="6">
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md="8">
                <Input
                  value={containerName}
                  onChange={(e) => setContainerName(e.target.value)}
                  placeholder="Поиск..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={containerMinPrice}
                  onChange={(e) => {
                    const min_price = parseInt(e.target.value) || 0;
                    setContainerMinPrice(min_price);
                  }}
                  placeholder="Цена..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={containerMaxPrice}
                  onChange={(e) => {
                    const max_price = parseInt(e.target.value) || 0;
                    setContainerMaxPrice(max_price);
                  }}
                  placeholder="Цена..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={containerMinDate}
                  onChange={(e) => {
                    const min_date = e.target.value || "";
                    setContainerMinDate(min_date);
                  }}
                  placeholder="Дата..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={containerMaxDate}
                  onChange={(e) => {
                    const max_date = e.target.value || "";
                    setContainerMaxDate(max_date);
                  }}
                  placeholder="Дата..."
                ></Input>
              </Col>
              <Col>
                <Button color="primary" className="w-100 search-btn">
                  Поиск
                </Button>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
      <Row>
        {containers?.map((container) => (
          <Col key={container.id} xs="4">
            <ContainerCard container={container} isMock={isMock} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ContainersListPage;
