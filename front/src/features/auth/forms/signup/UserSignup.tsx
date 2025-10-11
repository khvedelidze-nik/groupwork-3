import TextInput from "../../inputs/TextInput";

interface UserSignupInterface {
  address: string;
  setAddress: (value: string) => void;
}

const UserSignup = ({ address, setAddress }: UserSignupInterface) => {
  return (
    <TextInput
      id="address"
      type="text"
      label="Full Address"
      value={address}
      setValue={setAddress}
    />
  );
};

export default UserSignup;
