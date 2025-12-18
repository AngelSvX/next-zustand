export interface RegisterUserDTO{
  username: string;
  email: string;
  password: string
}

export interface RegisterState{
  user: RegisterUserDTO | null;
  userData: UserDTO | null;
  loading: boolean;
  error: string | null;
  fetchRegisterUser: (user: RegisterUserDTO) => Promise<void>;
}

export interface LoginUserDTO{
  email: string;
  password: string
}

export interface UserDTO{
  id: number,
  username: string,
  email: string
}