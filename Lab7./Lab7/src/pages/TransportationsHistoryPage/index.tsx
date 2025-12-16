import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import api from "api/axios";
import Transportations from "src/components/Transportations";

const TransportationsHistoryPage = () => {
  const { transportation_id } = useParams<{ transportation_id: string }>();
  const { token } = useSelector((state: RootState) => state.authSlice);
  const [status, setStatus] = useState(null);
  const [containers, setContainers] = useState([]);

  const fetchTransportation = async (transportation_id: number) => {
    try {
      const response = await api.get(`/transportations/${transportation_id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("transportations/draft id = ", response.data);
      setStatus(response.data.status);
      const preContainers = response.data.containers;
      const cont = preContainers.map((item) => {
        return { container: item, count: item.count };
      });
      console.log("preContainers", cont);
      setContainers(cont);
    } catch {
      console.log("Ошибка получения списка транспортировки");
    }
  };

  useEffect(() => {
    fetchTransportation(transportation_id);
  }, []);

  return (
    <Transportations
      title={`Содержимое заказа №${transportation_id}`}
      status={status}
      containers={containers}
      onRemove={(id: number) => console.log(id)}
      onSubmit={() => console.log("submit")}
    ></Transportations>
  );
};

export default TransportationsHistoryPage;
