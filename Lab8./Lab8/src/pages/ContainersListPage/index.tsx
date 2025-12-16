import { Button, Col, Container, Form, Input, Row } from "reactstrap";
import moment from "moment";
import { T_Container } from "src/modules/types.ts";
import ContainerCard from "components/ContainerCard";
import { ContainerMocks } from "src/modules/mocks.ts";
import { FormEvent, useEffect } from "react";
import * as React from "react";
import {
  setContainerNameSearch,
  setContainerMinPrice,
  setContainerMaxPrice,
  setContainerMinDate,
  setContainerMaxDate,
} from "src/app/filtersSlice";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";

type Props = {
  containers: T_Container[];
  setContainers: React.Dispatch<React.SetStateAction<T_Container[]>>;
  isMock: boolean;
  setIsMock: React.Dispatch<React.SetStateAction<boolean>>;
};

const ContainersListPage = ({
  containers,
  setContainers,
  isMock,
  setIsMock,
}: Props) => {
  const dispatch = useDispatch();
  const container_name = useSelector(
    (state: RootState) => state.filtersSlice.containerName
  );
  const min_price = useSelector(
    (state: RootState) => state.filtersSlice.minPrice
  );
  const max_price = useSelector(
    (state: RootState) => state.filtersSlice.maxPrice
  );
  const min_date = useSelector(
    (state: RootState) => state.filtersSlice.minDate
  );
  const max_date = useSelector(
    (state: RootState) => state.filtersSlice.maxDate
  );
  const fetchData = async () => {
    try {
      let search = "";
      const filter_array = [];
      if (container_name) filter_array.push(`container_name=${container_name}`);
      if (min_date) filter_array.push(`date_start=${min_date}`);
      if (max_date) filter_array.push(`date_end=${max_date}`);
      if (min_price) filter_array.push(`price_start=${min_price}`);
      if (max_price) filter_array.push(`price_end=${max_price}`);
      search = "?" + filter_array.join("&");
      const response = await fetch(`/api/containers/${search}`);
      const data = await response.json();
      setContainers(data.containers);
      setIsMock(false);
    } catch {
      createMocks();
    }
  };

  const createMocks = () => {
    setIsMock(true);
    const mindate = moment(min_date);
    const maxdate = moment(max_date);
    setContainers(
      ContainerMocks.filter(
        (container) =>
          (!min_date || mindate.diff(container.date) <= 0) &&
          (!max_date || maxdate.diff(container.date) >= 0) &&
          min_price <= container.price &&
          (!max_price || container.price <= max_price) &&
          container.name.toLowerCase().includes(container_name)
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
                  value={container_name}
                  onChange={(e) =>
                    dispatch(
                      setContainerNameSearch({
                        ContainerNameSearch: e.target.value,
                      })
                    )
                  }
                  placeholder="Поиск..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={min_price}
                  onChange={(e) =>
                    dispatch(
                      setContainerMinPrice({
                        ContainerMinPrice: e.target.value,
                      })
                    )
                  }
                  placeholder="Цена..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={max_price}
                  onChange={(e) =>
                    dispatch(
                      setContainerMaxPrice({
                        ContainerMaxPrice: e.target.value,
                      })
                    )
                  }
                  placeholder="Цена..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={min_date}
                  onChange={(e) =>
                    dispatch(
                      setContainerMinDate({
                        ContainerMinDate: e.target.value,
                      })
                    )
                  }
                  placeholder="Дата..."
                ></Input>
              </Col>
            </Row>
            <Row>
              <Col md="8">
                <Input
                  value={max_date}
                  onChange={(e) =>
                    dispatch(
                      setContainerMaxDate({
                        ContainerMaxDate: e.target.value,
                      })
                    )
                  }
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
