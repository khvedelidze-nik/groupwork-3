const BASE_URL = import.meta.env.REACT_APP_API_URL;
const API_KEY = import.meta.env.API_KEY;

const getUser = async (id: number | string) => {
  const res = await fetch(`${BASE_URL}/auth/users/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-bypass-token": API_KEY,
    },
  });

  if (!res.ok) throw new Error(`Error: ${res.status}`);
  return res.json();
};

export default getUser;
