import axios from "axios";
import { IAuthProps, ILoginResponse, IProfileProps } from "../type";

export const loginApi = async (body: IAuthProps): Promise<ILoginResponse> => {
  const res = await axios.post(
    "https://test-fe.mysellerpintar.com/api/auth/login",
    {
      body: {
        username: body.username,
        password: body.password,
      },
    }
  );
  return res.data;
};

export const registerApi = async (body: IAuthProps): Promise<void> => {
  const res = await axios.post(
    "https://test-fe.mysellerpintar.com/api/auth/register",
    {
      body: {
        username: body.username,
        password: body.password,
        role: body.role,
      },
    }
  );
};

export const profileApi = async (): Promise<IProfileProps> => {
  const res = await axios.get(
    "https://test-fe.mysellerpintar.com/api/auth/profile"
  );
  return res.data;
};
