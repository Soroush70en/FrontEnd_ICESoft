interface IRoleUser {
  pkId: string,
  role: string,
  shopId: number | null,
  shopName: string
}

interface ISetRole {
  userId: string,
  role: string,
  shopId: number | null,
}

interface IRole {
  roleName: string,
  pRoleName: string,
}

interface IUser {
  pkId?: string,
  itemCode?: string,
  username: string,
  firstname: string,
  lastname: string,
  fullname: string,
  nationalCode: string,
  mobile: string,
  state: boolean,
  brandId?: number | null,
  brandName: string,
  createAt?: string,
  createdAt?: string,
  roles: IRoleUser[] | []
}

interface IUserRegister {
  username: string,
  firstname: string,
  lastname: string,
  nationalCode: string,
  mobile: string,
  role: string,
  brandId: number | null,
  shopId: number | null,
  password: string,
  repeatPassword: string
}

interface IUserEdit {
  userId: string,
  firstname: string,
  lastname: string,
  mobile: string,
  nationalCode: string,
  state: boolean,
}

interface IUserChangePassword {
  username: string,
  password: string,
  newPassword: string,
  repeatPassword: string
}


interface IUserPayload {
  pkId: number | null,
  username: number | null,
  firstname: string | null,
  lastname: string | null,
  brandId: number | null,
  mobile: string | null,
  role: string | null,
  nationalCode: string | null,
  itemCode: string | null,
  state: boolean,
  page: number,
  perPage: number
}