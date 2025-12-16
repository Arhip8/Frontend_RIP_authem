import { T_Container } from "src/modules/types.ts";
import { createSlice } from "@reduxjs/toolkit";
import api from "api/axios";
import type { AppDispatch } from "./store";

export interface ContTran {
  container: T_Container;
  count: number;
}

export interface ContainersList {
  containers: ContTran[];
  transportation_id: number | null;
}

const initialState: ContainersList = {
  containers: [],
  transportation_id: null,
};

export const transportationsSlice = createSlice({
  name: "transportations",
  initialState,
  reducers: {
    addContainer: (state, action) => {
      const container = action.payload;
      const findContainer = state.containers.find(
        (item) => item.container.id == container.id
      );
      if (findContainer && container.count)
        findContainer.count = container.count;
      else if (findContainer && !container.count) findContainer.count++;
      else state.containers.push({ container: container, count: 1 });
    },
    removeContainer: (state, action) => {
      const container_id = action.payload;
      const position = state.containers.findIndex(
        (item) => item.container.id == container_id
      );
      state.containers.splice(position, 1);
    },
    addContainers: (state, action) => {
      state.containers = [];
      action.payload.forEach((element) => {
        let count = element.count;
        let container = element;
        state.containers.push({ container, count });
      });
    },
    setTransportationId: (state, action) => {
      state.transportation_id = action.payload;
    },
  },
});

export const {
  addContainer,
  removeContainer,
  addContainers,
  setTransportationId,
} = transportationsSlice.actions;

export default transportationsSlice.reducer;

const fetchTransportationContainers = async (id: number, token: string) => {
  try {
    const response = await api.get(`/transportations/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.containers;
  } catch {
    console.log("Ошибка получения списка транспортировки");
  }
};

export const fetchTransportations =
  (token: string) => async (dispatch: AppDispatch) => {
    try {
      const response = await api.get(`/transportations/draft`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("transportations/draft id = ", response.data.id);
      dispatch(setTransportationId(response.data.id));
      if (response.data.id) {
        const transportationContainers = await fetchTransportationContainers(
          response.data.id,
          token
        );
        dispatch(addContainers(transportationContainers));
      }
    } catch {
      console.log("Ошибка получения списка транспортировки");
    }
  };

export const add_to_transportation =
  (container: T_Container, token: string) => async (dispatch: AppDispatch) => {
    try {
      const container_id = container.id;
      const response = await api.post(
        `/containers/${container_id}/add_to_transportation/`,
        null,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("addContainer", response.data);
      dispatch(addContainer(response.data));
    } catch (error) {
      console.error(error);
    }
  };
