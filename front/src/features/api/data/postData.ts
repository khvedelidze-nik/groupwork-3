const BASE_URL = import.meta.env.REACT_APP_API_URL;
const API_KEY = import.meta.env.API_KEY;

const postData = async (formData: object, resource: string) => {
  const data = {
    data: [formData],
  };
  const res = await fetch(`${BASE_URL}/resource/${resource}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-bypass-token": API_KEY,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error: ${res.status}`);
  return res.json();
};

export default postData;
