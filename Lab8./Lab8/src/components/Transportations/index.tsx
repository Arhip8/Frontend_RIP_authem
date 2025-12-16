import { Button, Col, Container, Row } from "reactstrap";
import ContainerCard from "components/ContainerCard";

import { ContTran } from "app/transportationsSlice";

interface Props {
  title: string;
  containers: ContTran[];
  status: number;
  onRemove: (id: number) => void;
  onSubmit: () => void;
}

const Transportations = ({
  title,
  containers,
  status,
  onRemove,
  onSubmit,
}: Props) => {
  return (
    <Container>
      <Row>
        <Col>
          <h1>{title}</h1>
        </Col>
      </Row>
      <Row>
        {containers?.map((item) => (
          <Col key={item.container.id} xs="4">
            <ContainerCard
              container={item.container}
              isMock={false}
              count={item.count}
              status={status}
              onClick={() => onRemove(item.container.id)}
            />
          </Col>
        ))}
      </Row>
      {containers.length > 0 && status === 1 && (
        <Row>
          <Col>
            <Button onClick={() => onSubmit()}>Заказать перевозку</Button>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Transportations;
