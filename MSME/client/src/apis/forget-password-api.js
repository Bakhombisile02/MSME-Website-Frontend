import instance from "@/utils/axios-instanse";

export const sendEmail = async (email) => {
  const response = await instance.put(`/msme-business/forget-password-send-otp/${email}`);
  return response;
};

export const verifyCode = async (data) => {
  const response = await instance.put(`/msme-business/forget-password-otp-verify/${data.email}/${data.otp}`);
  console.log("response",response.status)
  return response;
};

export const createNewPassword = async (data) => {
  const response = await instance.put(`/msme-business/forget-password/${data.email}/${data.password}`);
  return response;
}