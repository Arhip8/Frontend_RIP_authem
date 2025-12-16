import {
  Button,
  Card,
  CardBody,
  CardImg,
  CardText,
  CardTitle,
} from "reactstrap";
import mockImage from "assets/mock.png";
import { Link } from "react-router-dom";
import { T_Container } from "modules/types.ts";

interface ContainerCardProps {
  container: T_Container;
  isMock?: boolean;
  count?: number;
  onClick?: () => void;
  status: number;
}

const ContainerCard = ({
  container,
  isMock,
  count,
  onClick,
  status,
}: ContainerCardProps) => {
  return (
    <Card
      key={container.id}
      style={{
        width: "18rem",
        margin: "0 auto 50px",
        height: "calc(100% - 50px)",
      }}
    >
      <CardImg
        src={isMock ? (mockImage as string) : container.image}
        style={{ height: "200px" }}
      />
      <CardBody className="d-flex flex-column justify-content-between">
        <CardTitle tag="h5">{container.name}</CardTitle>
        <CardText>Вес: {container.weight} т</CardText>
        <CardText>Дата: {container.date}</CardText>
        <CardText>Цена: {container.price} т.р.</CardText>
        {count && (
          <CardText>
            <strong>Количество: {count}</strong>
          </CardText>
        )}
        <Link to={`/containers/${container.id}`}>
          <Button color="primary" className="m-1">
            Открыть
          </Button>
        </Link>
        {count && status === 1 && (
          <Button color="danger" onClick={onClick} className="m-1">
            Удалить
          </Button>
        )}
      </CardBody>
    </Card>
  );
};

export default ContainerCard;
