import React, {createContext, ReactNode, useState} from 'react';

// define interface
export interface ISnackbarOption {
  isShow: boolean,
  title: string
}

interface ISnackbarOptionContext {
  snackbarOption: ISnackbarOption;
  setSnackbarOption: React.Dispatch<React.SetStateAction<ISnackbarOption>>;
}

export const initSnackbarOptionContext = {
  snackbarOption: {
    isShow: false,
    title: ''
  },
  setSnackbarOption: () => {
  }
};
// create context
const SnackbarOptionContext = createContext<ISnackbarOptionContext>(initSnackbarOptionContext);

// create snackbarOption provider
const SnackbarOptionProvider: React.FC<{ children: ReactNode }> = ({children}) => {
  const [snackbarOption, setSnackbarOption] = useState<ISnackbarOption>(initSnackbarOptionContext.snackbarOption);
  
  return (
    <SnackbarOptionContext.Provider value={{snackbarOption, setSnackbarOption}}>
      {children}
    </SnackbarOptionContext.Provider>
  );
};

export {SnackbarOptionProvider, SnackbarOptionContext};
