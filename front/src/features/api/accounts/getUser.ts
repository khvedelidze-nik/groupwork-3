import getData from "../data/getData";

export const getUser = (id: number | string) => {
  return getData("users", id);
};
