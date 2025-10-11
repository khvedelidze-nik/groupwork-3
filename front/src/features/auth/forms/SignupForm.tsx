import React, { useState } from "react";
import { StyledAuthForm } from "../../../styles/forms/StyledAuthForm";
import {
  Button,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { StyledLink } from "../../../styles/links/StyledLink";
import type { UserRoleType } from "../../../shared/types/UserRoleType";
import PasswordInput from "../inputs/PasswordInput";
import TextInput from "../inputs/TextInput";
import UserSignup from "./signup/UserSignup";
import CourierSignup from "./signup/CourierSignup";
import { addUser } from "../../api/accounts/addUser";
import type { WorkingDaysInterface } from "../../../shared/interfaces/WorkingDaysInterface";
// import type { WorkingDaysInterface } from "../../../shared/interfaces/WorkingDaysInterface";

const SignupForm: React.FC = () => {
  const [role, setRole] = useState<UserRoleType>("USER");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [pID, setPID] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [profileImage, setProfileImage] = useState<string>("");
  // USER
  const [address, setAddress] = useState<string>("");
  // COURIER
  const [vehicle, setVehicle] = useState<string>("");
  const [workingDays, setWorkingDays] = useState<WorkingDaysInterface>({
    monday: null,
    tuesday: null,
    wednesday: null,
    thursday: null,
    friday: null,
    saturday: null,
    sunday: null,
  });

  const handleCleanup = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhoneNumber("");
    setPID("");
    setPassword("");
    setConfirmPassword("");
    setAddress("");
    setVehicle("");
    setProfileImage("");
    setWorkingDays({
      monday: null,
      tuesday: null,
      wednesday: null,
      thursday: null,
      friday: null,
      saturday: null,
      sunday: null,
    });
  };
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addUser({
      firstName: firstName,
      lastName: lastName,
      pid: Number(pID),
      phoneNumber: Number(phoneNumber),
      email: email,
      password: password,
      profileImage: profileImage,
      role: role,
      address: address,
      vehicle: vehicle,
      workingDays: workingDays,
    });

    handleCleanup();
  };
  return (
    <StyledAuthForm onSubmit={onSubmit}>
      <Typography>
        <h2>Sign Up</h2>
      </Typography>
      <FormControl>
        <InputLabel id="role-select-label">Role *</InputLabel>
        <Select
          size="small"
          variant="outlined"
          labelId="role-select-label"
          id="role-select"
          label="Role *"
          value={role}
          onChange={(e: SelectChangeEvent) => {
            setRole(e.target.value as UserRoleType);
            handleCleanup();
          }}
        >
          <MenuItem value="USER">User</MenuItem>
          <MenuItem value="COURIER">Courier</MenuItem>
        </Select>
      </FormControl>
      <Grid container spacing={2}>
        <Grid size={6}>
          <TextInput
            id="first-name"
            type="text"
            label="First Name"
            value={firstName}
            setValue={setFirstName}
          />
        </Grid>
        <Grid size={6}>
          <TextInput
            id="last-name"
            type="text"
            label="Last Name"
            value={lastName}
            setValue={setLastName}
          />
        </Grid>
      </Grid>
      <TextInput
        id="email"
        type="text"
        label="Email"
        value={email}
        setValue={setEmail}
      />
      <Grid container spacing={2}>
        <Grid size={6}>
          <TextInput
            id="phone-number"
            type="number"
            label="Phone Number"
            value={phoneNumber}
            setValue={setPhoneNumber}
          />
        </Grid>
        <Grid size={6}>
          <TextInput
            id="pid"
            type="number"
            label="Private ID"
            value={pID}
            setValue={setPID}
          />
        </Grid>
      </Grid>
      <Divider />
      {role === "USER" ? (
        <UserSignup address={address} setAddress={setAddress} />
      ) : role === "COURIER" ? (
        <CourierSignup vehicle={vehicle} setVehicle={setVehicle} />
      ) : null}
      <Divider />
      <Grid container spacing={2}>
        <Grid size={6}>
          <PasswordInput
            id="password"
            label="Password *"
            value={password}
            setValue={setPassword}
          />
        </Grid>
        <Grid size={6}>
          <PasswordInput
            id="confirm-password"
            label="Confirm Password *"
            value={confirmPassword}
            setValue={setConfirmPassword}
          />
        </Grid>
      </Grid>

      <Button size="small" variant="contained" type="submit">
        Sign Up
      </Button>
      <Button variant="outlined">
        <StyledLink to={"/"}>Cancel</StyledLink>
      </Button>

      <Divider />
      <Typography>
        <span>Already have an account?</span>
      </Typography>
      <Button size="small" variant="outlined">
        <StyledLink to={"/login"}>Log In</StyledLink>
      </Button>
    </StyledAuthForm>
  );
};

export default SignupForm;
