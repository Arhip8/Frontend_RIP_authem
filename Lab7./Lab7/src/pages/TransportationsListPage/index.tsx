import React, { useEffect, useState, ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Button } from "reactstrap";
import CustomTable from "src/components/CustomTable";
import { RootState } from "src/app/store";
import api from "api/axios";
import { useNavigate } from "react-router-dom";

interface CalculationsFilters {
  status: string;
  data_formation_start: string;
  data_formation_end: string;
}

const TransportationsList = () => {
  const { token } = useSelector((state: RootState) => state.authSlice);
  const dispatch = useDispatch();
  const [filters, setFilters] = useState({
    status: "",
    date_formation_start: "",
    date_formation_end: "",
  });
  const [dateFormationStart, setDateFormationStart] = useState("");
  const [dateFormationEnd, setDateFormationEnd] = useState("");
  const [status, setStatus] = useState("");
  const [transportations, setTransportations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTransportations();
  }, [filters]);

  const fetchTransportations = async () => {
    try {
      const response = await api.get(`/transportations/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("transportations", response.data);
      setTransportations(response.data);
    } catch {
      console.log("Ошибка получения списка транспортировки");
    }
  };

  const applyFilters = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    const newFilters: CalculationsFilters = {
      status: status,
      data_formation_start: dateFormationStart,
      data_formation_end: dateFormationEnd,
    };

    await dispatch(updateFilters(newFilters));
    setFilters(newFilters);
  };

  const routTransportation = (transportation_id: number) => {
    console.log("History", transportation_id);
    navigate(`/history/${transportation_id}`);
  };

  return (
    <Container>
      {false && (
        <form onSubmit={applyFilters}>
          <Row className="mb-4 d-flex align-items-center">
            <Col md="2" className="d-flex flex-row gap-3 align-items-center">
              <label>От</label>
              <input
                type="date"
                value={dateFormationStart}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setDateFormationStart(e.target.value)
                }
                required
              />
            </Col>
            <Col md="2" className="d-flex flex-row gap-3 align-items-center">
              <label>До</label>
              <input
                type="date"
                value={dateFormationEnd}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setDateFormationEnd(e.target.value)
                }
                required
              />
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
        <CustomTable
          data={transportations}
          onClick={(id) => routTransportation(id)}
        ></CustomTable>
      ) : (
        <h3 className="text-center mt-5">Транспортировки не найдены</h3>
      )}
    </Container>
  );
};

export default TransportationsList;
