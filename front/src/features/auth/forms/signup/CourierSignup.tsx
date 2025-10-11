import { Grid } from "@mui/material";
import TextInput from "../../inputs/TextInput";
// import type { WorkingDaysInterface } from "../../../../shared/interfaces/WorkingDaysInterface";

interface CourierSignupInterface {
  vehicle: string;
  setVehicle: (value: string) => void;
  //   workingDays: WorkingDaysInterface;
  //   setWorkingDays: (value: WorkingDaysInterface) => void;
}

const CourierSignup = ({
  vehicle,
  setVehicle,
}: //   workingDays,
//   setWorkingDays,
CourierSignupInterface) => {
  return (
    <Grid container spacing={2}>
      <Grid size={6}>
        <TextInput
          id="vehicle"
          type="text"
          label="Vehicle"
          value={vehicle}
          setValue={setVehicle}
        />
      </Grid>
      {/* <Grid size={6}>
        <TextInput
          id="address"
          type="text"
          label="Working Days"
          value={workingDays}
          setValue={setWorkingDays}
        />
      </Grid> */}
    </Grid>
  );
};

export default CourierSignup;
