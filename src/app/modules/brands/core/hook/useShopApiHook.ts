import {ChangeEvent, Dispatch, SetStateAction, useContext, useEffect, useState} from 'react';
import {IBrands} from '@/app/modules/brands/core/model/brand.ts';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis as apisShop} from '@/app/modules/brands/core/service';
import {apis as apisBrand} from '@/app/modules/brands/core/service';
import {toast} from 'react-toastify';
import {IShops} from '@/app/modules/brands/core/model/shop.ts';

type Props = {
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  setDeleteDialog: Dispatch<SetStateAction<boolean>>,
  setMode: Dispatch<SetStateAction<'Insert' | 'Update'>>,
  selectedItem: IShops,
  setSelectedItem: Dispatch<SetStateAction<IShops>>,
  paginationModel: IPagination,
  setPaginationModel: Dispatch<SetStateAction<IPagination>>,
  setPageCount: Dispatch<SetStateAction<number>>,
  setSHops: Dispatch<SetStateAction<IShops[] | []>>,
}
const useShopApiHook = ({
  setOpenDialog,
  setDeleteDialog,
  setMode,
  selectedItem,
  setSelectedItem,
  paginationModel,
  setPaginationModel,
  setPageCount,
  setSHops
}: Props) => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [brands, setBrands] = useState<IBrands[] | []>([]);
  // ------------------------- mutation --------------------------------
  const {mutate: getShop} = useMutation(apisShop.shops.get);
  const {mutate: deleteShop} = useMutation(apisShop.shops.delete);
  const {mutate: downloadExcel} = useMutation(apisShop.shops.downloadFileExcel);
  const {mutate: uploadExcel} = useMutation(apisShop.shops.uploadFileExcel);
  const {mutate: getBrand} = useMutation(apisBrand.brands.get);
  // ------------------------- methods --------------------------------
  const getShops = () => {
    setLoading(true);
    const payload = {
      name: null,
      brandId: null,
      itemCode: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getShop({...payload}, {
      onSuccess: (response) => {
        setSHops(response.data?.data?.data);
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
  
  const getBrands = () => {
    setLoading(true);
    const payload = {
      title: null,
      itemCode: null,
      state: true,
      page: 1,
      perPage: 1000
    };
    getBrand({...payload}, {
      onSuccess: (response) => {
        setBrands(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const addShop = () => {
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateShop = (item: IShops) => {
    setMode('Update');
    setSelectedItem({...item});
    setOpenDialog(true);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getShops();
  };
  
  const showDialogDelete = (item: IShops) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteShop(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getShops();
        }
      });
    }
  };
  
  const downloadExcelTemplate = () => {
    downloadExcel();
  };
  
  const changeFile = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      uploadExcel(event.target.files[0], {
        onSuccess: (res) => {
          console.log(res);
        }
      });
    }
  };
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getShops();
    getBrands();
  }, [paginationModel.page]);
  
  return {brands, deleteItem, showDialogDelete, onSubmit, updateShop, addShop, downloadExcelTemplate, changeFile};
};

export default useShopApiHook;