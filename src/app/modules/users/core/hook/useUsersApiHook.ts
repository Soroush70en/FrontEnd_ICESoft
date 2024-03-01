import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation, useQuery} from '@tanstack/react-query';
import {apis} from '@/app/modules/users/core/service';
import {apis as brandsApi} from '@/app/modules/brands/core/service';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import DataFilterFile from '@/core/content/filterData.json';
import {initShopPayload} from '@/app/modules/brands/core/content/shop.ts';
import {initUser, initUsersPayload} from '@/app/modules/users/core/content';
import {IBrand} from '@/app/modules/brands/core/model/brand.ts';
import {initBrand} from '@/app/modules/brands/core/content/brand.ts';

const useUsersApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openDialogUpdate, setOpenDialogUpdate] = useState<boolean>(false);
  const [openDialogRole, setOpenDialogRole] = useState<boolean>(false);
  const [openDialogChangePassword, setOpenDialogChangePassword] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<
    IUser | IUserRegister | IUserEdit | ISetRole | IUserChangePassword
  >(initUser);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [users, setUsers] = useState<IUser[] | []>([]);
  const [brands, setBrands] = useState<IBrand[] | []>([]);
  const [shops, setShops] = useState<IShop[] | []>([]);
  const [payload, setPayload] = useState<IUserPayload>({
    ...initUsersPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getUsers} = useMutation(apis.user.get);
  const roles = useQuery({queryKey: ['roleList'], queryFn: apis.role.get}).data?.data?.data ?? []
  const {mutate: getBrands} = useMutation(brandsApi.brands.get);
  const {mutate: getShops} = useMutation(brandsApi.shops.get);
  // ------------------------- methods --------------------------------
  const getUsersApi = () => {
    setLoading(true);
    getUsers({...payload}, {
      onSuccess: (response) => {
        setUsers(response.data?.data?.data);
        setPageCount(Math.ceil(response.data?.data?.paginate?.total / paginationModel.perPage));
        setPaginationModel({
          page: response.data?.data?.paginate?.page,
          perPage: response.data?.data?.paginate?.perPage,
          total: response.data?.data?.paginate?.total
        });
        setLoading(false);
      }
    });
  };
  const getBrandsApi = () => {
    setLoading(true);
    getBrands({
      ...initBrand,
      page: 1,
      perPage: 1000
    }, {
      onSuccess: (response) => {
        setBrands(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  
  const getShopsApi = () => {
    setLoading(true);
    const payload = {
      ...initShopPayload,
      page: 1,
      perPage: 1000
    };
    getShops({...payload}, {
      onSuccess: (response) => {
        setShops(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const register = () => {
    setSelectedItem({...initUser, brandId: brands[0].pkId, shopId: shops[0].pkId, role: roles[0].roleName});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const addRole = (item: IUser) => {
    setSelectedItem({userId: item.pkId ?? '', shopId: shops[0].pkId ?? null, role: roles[0].roleName});
    setTimeout(() => {
      setOpenDialogRole(true);
    }, 500);
  };
  
  const setNewPassword = (item: IUser) => {
    setSelectedItem({
      username: item.username,
      password: '',
      newPassword: '',
      repeatPassword: ''
    });
    setTimeout(() => {
      setOpenDialogChangePassword(true);
    }, 500);
  };
  
  const updateUser = (item: IUser) => {
    setSelectedItem({
      userId: item.pkId ?? '',
      firstname: item.firstname,
      lastname: item.lastname,
      mobile: item.mobile,
      nationalCode: item.nationalCode,
      state: item.state
    });
    setTimeout(() => {
      setOpenDialogUpdate(true);
    }, 1000);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    setOpenDialogUpdate(false);
    setOpenDialogRole(false);
    setOpenDialogChangePassword(false);
    getUsersApi();
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'users');
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getUsersApi();
    getBrandsApi();
    getShopsApi();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialog,
    openDialogUpdate,
    openDialogRole,
    openDialogChangePassword,
    pageCount,
    users,
    brands,
    shops,
    roles,
    payload,
    setPayload,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    setOpenDialogUpdate,
    setOpenDialogRole,
    setOpenDialogChangePassword,
    selectedItem,
    onSubmit,
    getUsersApi,
    register,
    addRole,
    setNewPassword,
    updateUser
  };
};

export default useUsersApiHook;