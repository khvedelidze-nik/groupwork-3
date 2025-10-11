import $axios from "../../http";

interface loginUserProps {
  email: string;
  password: string;
}

const loginUser = async (formData: loginUserProps) => {
  try {
    $axios
      .post("/auth/login", { ...formData })
      .then((res) => console.log(res.data))
      .catch((err) => console.log(err));
  } catch (error) {
    console.log(error);
  }
};

export default loginUser; // რაღაცა ვერ მუაობს კარგად
