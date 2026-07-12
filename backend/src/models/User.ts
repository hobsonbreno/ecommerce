export type Role = 'ADMIN' | 'CUSTOMER';

export interface IUser {
  id: string;
  username: string;
  email: string;
  role: Role;
}

export class User implements IUser {
  id: string;
  username: string;
  email: string;
  role: Role;

  constructor(id: string, username: string, email: string, role: Role) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.role = role;
  }
}
