// this code is for post all userdetails to the api server

import axios from "axios";

export const postUserLocation = async (formData: FormData, userId: any) => {
  console.log("posting location file for userId:", userId);
  console.log("formData:", formData);
  try {
    const response = await axios.post(
      "https://67386c2e4eb22e24fca7e0a5.mockapi.io/cloudbook/api/location",
      formData,
      {
        headers: {
          userId: userId,
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log("error", error);
  }
};
