export interface IAuthProps {
  username: string;
  password: string;
  role?: string | null;
}

export interface ILoginResponse {
  token: string;
}

export interface IProfileProps {
  id: string;
  username: string;
  role: string;
}
