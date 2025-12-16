export type T_Container = {
  id: number;
  name: string;
  description: string;
  weight: number;
  image: string;
  price: number;
  date: string;
  status: number;
  count?: number;
};

const values = {
  id: 1,
  name: "ssss",
  description: "dddd",
  weight: 40,
  image: "url",
  status: 1,
  count: 2,
} as T_Container;

const container: T_Container = values;

console.log(container);
