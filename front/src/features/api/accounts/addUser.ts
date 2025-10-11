import type { AccountInterface } from "../../../shared/interfaces/AccountInterface";

export const addUser = (formData: AccountInterface) => {
  console.log(
    formData.firstName,
    formData.lastName,
    formData.email,
    formData.phoneNumber,
    formData.password,
    formData.role
  ); // დროებით
  // დასამატებელია ბაზაში დამატების მოთხოვნა
};
