import React, { useEffect, useState, ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Button, Input } from "reactstrap";
import CustomTable from "src/components/CustomTable";
import { RootState } from "src/app/store";
import api from "api/axios";
import { useNavigate } from "react-router-dom";
import ModeratorTable from "src/components/ModeratorTable";

interface CalculationsFilters {
  status: string;
  date_formation_start: string;
  date_formation_end: string;
}

const ModerationPage = () => {
  const { token } = useSelector((state: RootState) => state.authSlice);
  // const dispatch = useDispatch();
  const [filters, setFilters] = useState({
    status: "",
    date_formation_start: "",
    date_formation_end: "",
  });
  const [dateFormationStart, setDateFormationStart] = useState("");
  const [dateFormationEnd, setDateFormationEnd] = useState("");
  const [status, setStatus] = useState("");
  const [transportations, setTransportations] = useState([]);
  const [usersOptions, setUserOptions] = useState([]);
  const [owner, setOwner] = useState("");
  const navigate = useNavigate();

  const options = [
    { id: 0, name: "Выберите" },
    { id: 1, name: "Введён" },
    { id: 2, name: "В работе" },
    { id: 3, name: "Завершен" },
    { id: 4, name: "Отклонен" },
    { id: 5, name: "Удален" },
  ];

  useEffect(() => {
    fetchTransportations();
  }, [filters]);

  useEffect(() => {
    const id = setTimeout(fetchTransportations, 2000);
    return () => clearTimeout(id);
  });

  const fetchTransportations = async () => {
    try {
      let search = "";
      if (
        filters.status ||
        filters.date_formation_start ||
        filters.date_formation_end
      ) {
        console.log("if");
        const filter_array = [];
        if (filters.status) filter_array.push(`status=${filters.status}`);
        if (filters.date_formation_start)
          filter_array.push(
            `date_formation_start=${filters.date_formation_start}`
          );
        if (filters.date_formation_end)
          filter_array.push(`date_formation_end=${filters.date_formation_end}`);
        search = "?" + filter_array.join("&");
      }
      const response = await api.get(`/transportations/${search}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      let userOptions = ["Выберите"];
      response.data.forEach((item) => {
        if (!userOptions.includes(item.owner)) {
          userOptions.push(item.owner);
        }
      });
      setUserOptions(userOptions);
      console.log("owner", owner);
      const filtered_Transportations = response.data.filter(
        (item) => item.owner === owner || owner === ""
      );
      setTransportations(filtered_Transportations);
    } catch {
      console.log("Ошибка получения списка транспортировки");
    }
  };

  const applyFilters = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    console.log("Вызов applyFilters", dateFormationStart, dateFormationEnd);
    const newFilters: CalculationsFilters = {
      status: status,
      date_formation_start: dateFormationStart,
      date_formation_end: dateFormationEnd,
    };

    setFilters(newFilters);
    console.log("filters.datestart", filters.date_formation_start);
  };

  const routTransportation = (transportation_id: number) => {
    navigate(`/history/${transportation_id}`);
  };

  const setTransportationStatus = async (
    transportation_id: number,
    status: string
  ) => {
    try {
      await api.put(
        `/transportations/${transportation_id}/update_status_admin/`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      await fetchTransportations();
    } catch {
      console.log("Ошибка изменения статуса");
    }
  };

  return (
    <Container>
      {true && (
        <form onSubmit={applyFilters}>
          <Row className="mb-4 d-flex align-items-center">
            <Col className="d-flex flex-row gap-3 align-items-center">
              <label>От</label>
              <Input
                type="date"
                value={dateFormationStart}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setDateFormationStart(e.target.value)
                }
              />
            </Col>
            <Col className="d-flex flex-row gap-3 align-items-center">
              <label>До</label>
              <Input
                type="date"
                value={dateFormationEnd}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setDateFormationEnd(e.target.value)
                }
              />
            </Col>
            <Col className="d-flex flex-row gap-3 align-items-center">
              <label>Статус</label>
              <Input
                type="select"
                value={status}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setStatus(e.target.value)
                }
              >
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </Input>
            </Col>
            <Col className="d-flex flex-row gap-3 align-items-center">
              <label>Владелец</label>
              <Input
                type="select"
                value={owner}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  e.target.value !== "Выберите"
                    ? setOwner(e.target.value)
                    : setOwner("");
                }}
              >
                {usersOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Input>
            </Col>
            <Col className="d-flex justify-content-end">
              <Button color="primary" type="submit">
                Применить
              </Button>
            </Col>
          </Row>
        </form>
      )}
      {transportations.length ? (
        <ModeratorTable
          data={transportations}
          onClick={(id: number) => routTransportation(id)}
          onComplete={(id: number) => setTransportationStatus(id, "3")}
          onReject={(id: number) => setTransportationStatus(id, "4")}
        ></ModeratorTable>
      ) : (
        <h3 className="text-center mt-5">Транспортировки не найдены</h3>
      )}
    </Container>
  );
};

export default ModerationPage;
