import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/products/core/service';
import {apis as shopApi} from '@/app/modules/brands/core/service'
import {
  ICostProduct,
  ICostProductForShop,
  IDiscountProduct,
  IDiscountProductForShop,
  IFeatureProduct,
  IInsertCostProductForShop,
  IProduct,
  IProductPayload,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';
import {initProduct, initProductPayload} from '@/app/modules/products/core/content/product.ts';
import DataFilterFile from '@/core/content/filterData.json';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {initShopPayload} from '@/app/modules/brands/core/content/shop.ts';

const useUpdateProductApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openUpdateCostProductDialog, setOpenUpdateCostProductDialog] = useState<boolean>(false);
  const [openUpdateDiscountProductDialog, setOpenUpdateDiscountProductDialog] = useState<boolean>(false);
  const [openUpdateCostProductForShop, setOpenUpdateCostProductForShop] = useState<boolean>(false);
  const [openUpdateDiscountProductForShop, setOpenUpdateDiscountProductForShop] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<
    IProduct |
    IUpdateProductProfile |
    IFeatureProduct |
    ICostProduct |
    IDiscountProduct |
    ICostProductForShop |
    IDiscountProductForShop |
    IInsertCostProductForShop
  >(initProduct);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [products, setProducts] = useState<IProduct[] | []>([]);
  const [shops, setShops] = useState<IShop[] | []>([]);
  const {itemCode, ...initOtherProductPayload} = initProductPayload
  const [payload, setPayload] = useState<IProductPayload>({
    ...initOtherProductPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getProducts} = useMutation(apis.products.getByExistShopId);
  const {mutate: getShops} = useMutation(shopApi.shops.get);
  // ------------------------- methods --------------------------------
  const getProductsApi = () => {
    setLoading(true);
    getProducts({...payload}, {
      onSuccess: (response) => {
        setProducts(response.data?.data?.data);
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
  const showDialogCostProduct = () => {
    setSelectedItem(
      {
        barcode: '',
        realCost: 0
      }
    )
    setTimeout(() => {
      setOpenUpdateCostProductDialog(true);
    }, 500);
  }
  const showDialogDiscountProduct = () => {
    setSelectedItem(
      {
        barcode: '',
        discart: 0
      }
    )
    setTimeout(() => {
      setOpenUpdateDiscountProductDialog(true);
    }, 500);
  }
  const showDialogCostProductShop = (item: IProduct) => {
    setSelectedItem(
      {
        barcode: item.barcode,
        shopId: item.shopId,
        realCost: item.realCost ?? 0
      }
    )
    setTimeout(() => {
      setOpenUpdateCostProductForShop(true);
    }, 1000);
  }
  const showDialogDiscountProductShop = (item: IProduct) => {
    setSelectedItem(
      {
        barcode: item.barcode,
        shopId: item.shopId,
        discart: item.discart ?? 0
      }
    )
    setTimeout(() => {
      setOpenUpdateDiscountProductForShop(true);
    }, 1000);
  }
  const onSubmit = () => {
    setOpenUpdateCostProductDialog(false)
    setOpenUpdateCostProductForShop(false)
    setOpenUpdateDiscountProductForShop(false)
    setOpenUpdateDiscountProductDialog(false)
    getProductsApi();
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'updateProduct');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsApi();
    getShopsApi();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openUpdateCostProductDialog,
    openUpdateDiscountProductDialog,
    openUpdateCostProductForShop,
    openUpdateDiscountProductForShop,
    pageCount,
    payload,
    dataFilter,
    products,
    shops,
    paginationModel,
    setPayload,
    setPaginationModel,
    setOpenUpdateCostProductDialog,
    setOpenUpdateDiscountProductDialog,
    setOpenUpdateCostProductForShop,
    setOpenUpdateDiscountProductForShop,
    selectedItem,
    setOpenFilterBox,
    showDialogCostProduct,
    showDialogDiscountProduct,
    showDialogCostProductShop,
    showDialogDiscountProductShop,
    onSubmit,
    getProductsApi
  };
};

export default useUpdateProductApiHook;