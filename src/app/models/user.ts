export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  remember?: boolean;
}

export class UserModel implements User {
  constructor(
    public email: string,
    public name: string = '',
    public password: string = '',
    public remember: boolean = false,
    public id?: number
  ) {}
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

export interface RegisterData extends LoginCredentials {
  name: string;
  termsAccepted: boolean;
}