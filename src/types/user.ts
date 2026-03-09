interface IAddress {
  city: string;
  country: string;
  address: string;
}

export interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  image: string;
  email: string;
  address: IAddress;
}

export interface IUsersResponse {
  users: IUser[];
  total: number;
  skip: number;
  limit: number;
}
