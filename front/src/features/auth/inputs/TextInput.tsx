import { TextField } from "@mui/material";

interface TextInputInterface {
  id: string;
  type: string;
  label: string;
  value: string;
  setValue: (value: string) => void;
}

const TextInput = ({
  id,
  type,
  label,
  value,
  setValue,
}: TextInputInterface) => {
  return (
    <TextField
      size="small"
      id={id}
      variant="standard"
      type={type}
      label={label}
      required
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

export default TextInput;
