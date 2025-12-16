import { useEffect } from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import api from "api/axios";
import {
  removeContainer,
  addContainers,
  fetchTransportations,
} from "app/transportationsSlice";
import Transportations from "src/components/Transportations";

const TransportationsListPage = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state: RootState) => state.authSlice);

  const { containers, transportation_id } = useSelector(
    (state: RootState) => state.transportationsSlice
  );

  const fetchTransportation = async () => {
    await dispatch(fetchTransportations(token));
  };

  const fullRemoveContainer = async (id: number) => {
    try {
      await api.delete(
        `/transportations/${transportation_id}/delete_container/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      dispatch(removeContainer(id));
    } catch {
      console.log("Ошибка удаления контейнера из перевозки");
    }
  };

  const handleSubmit = async () => {
    console.log("handleSubmit");
    try {
      await api.put(
        `/transportations/${transportation_id}/update_status_user/`,
        null,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      dispatch(addContainers([]));
    } catch {
      console.log("Ошибка удаления контейнера из перевозки");
    }
  };

  useEffect(() => {
    fetchTransportation();
  }, []);

  return (
    <Transportations
      title="Транспортировка"
      status={1}
      containers={containers}
      onRemove={(id: number) => fullRemoveContainer(id)}
      onSubmit={() => handleSubmit()}
    ></Transportations>
  );
};

export default TransportationsListPage;
