import React, {createContext, ReactNode, useEffect, useState} from 'react';
import {ROLE} from '@/core/models';

export const userKey = 'user';
export const accessToken = 'accessToken';
// 09154383525
// define interface
export interface IRole {
  // ------------------- update role object --------------------
  roleId: string,
  roleName: ROLE,
  brandId: string | null,
  shopId: string | null,
  ownerId: string | null,
  ownerName: string
}

export interface IUser {
  username: string,
  fullname: string,
  pRoleName: string,
  role: IRole,
  roles?: IRole[],
  loginId: string,
  token: string
}

interface IUserContext {
  user: IUser;
  setUser: React.Dispatch<React.SetStateAction<IUser>>;
}


export const getDataFromLocalStorage = () => {
  const user = localStorage.getItem(userKey);
  return user ? JSON.parse(user) : {};
};

const setDataInLocalStorage = (user: IUser) => {
  const {token, ...userVariable} = user;
  const jsonData = JSON.stringify(userVariable);
  localStorage.setItem(userKey, jsonData);
  if (token)
    localStorage.setItem(accessToken, token);
};

const initUserContext = {
  user: getDataFromLocalStorage(),
  setUser: () => {
  }
};
// create context
const UserContext = createContext<IUserContext>(initUserContext);
export const getToken = () => {
  return localStorage.getItem(accessToken);
};
// create user provider
const UserProvider: React.FC<{ children: ReactNode }> = ({children}) => {
  const [user, setUser] = useState<IUser>(getDataFromLocalStorage());
  
  
  useEffect(() => {
    const dataUser = getDataFromLocalStorage();
    setUser(dataUser);
  }, []);
  
  useEffect(() => {
    setDataInLocalStorage(user);
  }, [user]);
  
  return (
    <UserContext.Provider value={{user, setUser}}>
      {children}
    </UserContext.Provider>
  );
};

export {UserProvider, UserContext};
