const BASE_URL = import.meta.env.REACT_APP_API_URL;
const API_KEY = import.meta.env.API_KEY;

const deleteData = async (resource: string, id: number | string) => {
  const res = await fetch(`${BASE_URL}/resource/${resource}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "x-bypass-token": API_KEY,
    },
  });

  if (!res.ok) throw new Error(`Error: ${res.status}`);
  return res.json();
};

export default deleteData;
