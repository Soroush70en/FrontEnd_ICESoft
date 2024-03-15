import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/products/core/service';
import {apis as shopApi} from '@/app/modules/brands/core/service'
import {toast} from 'react-toastify';
import {
  ICostProduct, ICostProductForShop, IDiscountProduct, IDiscountProductForShop,
  IFeatureProduct, IInsertCostProductForShop,
  IProduct,
  IProductPayload,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';
import {initProduct, initProductPayload} from '@/app/modules/products/core/content/product.ts';
import {IProductOption} from '@/app/modules/products/core/model/productOption.ts';
import DataFilterFile from '@/core/content/filterData.json';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {initShopPayload} from '@/app/modules/brands/core/content/shop.ts';

const useProductApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openUpdateDialog, setOpenUpdateDialog] = useState<boolean>(false);
  const [openFeatureDialog, setOpenFeatureDialog] = useState<boolean>(false);
  const [openInsertCostProductShopDialog, setOpenInsertCostProductShopDialog] = useState<boolean>(false);
  const [openUpdateCostProductDialog, setOpenUpdateCostProductDialog] = useState<boolean>(false);
  const [openUpdateDiscountProductDialog, setOpenUpdateDiscountProductDialog] = useState<boolean>(false);
  const [openUploadInsertProduct, setOpenUploadInsertProduct] = useState<boolean>(false);
  const [openUploadCostProduct, setOpenUploadCostProduct] = useState<boolean>(false);
  const [openUpdateCostProductForShop, setOpenUpdateCostProductForShop] = useState<boolean>(false);
  const [openUploadDiscountProduct, setOpenUploadDiscountProduct] = useState<boolean>(false);
  const [openUpdateDiscountProductForShop, setOpenUpdateDiscountProductForShop] = useState<boolean>(false);
  const [openUploadOptionProduct, setOpenUploadOptionProduct] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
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
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(1);
  const [products, setProducts] = useState<IProduct[] | []>([]);
  const [productsType, setProductsType] = useState<IProductOption[] | []>([]);
  const [productsBrand, setProductsBrand] = useState<IProductOption[] | []>([]);
  const [shops, setShops] = useState<IShop[] | []>([]);
  const [payload, setPayload] = useState<IProductPayload>({
    ...initProductPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getProducts} = useMutation(apis.products.getByShopId);
  const {mutate: deleteProduct} = useMutation(apis.products.delete);
  const {mutate: getProductsType} = useMutation(apis.productType.get);
  const {mutate: getProductsBrand} = useMutation(apis.productBrand.get);
  const {mutate: getShops} = useMutation(shopApi.shops.get);
  // ------------------------- methods --------------------------------
  const getProductsApi = () => {
    setLoading(true);
    console.log(file)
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
  const getProductsOptionApi = () => {
    setLoading(true);
    const payload = {
      title: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getProductsType({...payload}, {
      onSuccess: (response) => {
        setProductsType(response.data?.data?.data);
        setLoading(false);
      }
    });
    getProductsBrand({...payload}, {
      onSuccess: (response) => {
        setProductsBrand(response.data?.data?.data);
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
  const deleteItem = () => {
    if ((selectedItem as IProduct)?.pkId) {
      deleteProduct((selectedItem as IProduct)?.pkId ?? 0, {
        onSuccess: () => {
          toast.success(`  محصول${(selectedItem as IProduct).productName}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getProductsApi();
        }
      });
    }
  };
  const addProduct = () => {
    setSelectedItem({...initProduct, fk_PBrand: productsBrand[0]?.pkId, fk_PType: productsType[0]?.pkId});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  const showUploadInsertProduct = () => {
    setFile(null)
    setTimeout(() => {
      setOpenUploadInsertProduct(true);
    }, 500);
  };
  const showUploadCostProduct = () => {
    setFile(null)
    setTimeout(() => {
      setOpenUploadCostProduct(true);
    }, 500);
  };
  const showUploadDiscountProduct = () => {
    setFile(null)
    setTimeout(() => {
      setOpenUploadDiscountProduct(true);
    }, 500);
  };
  const showUploadOptionProduct = () => {
    setFile(null)
    setTimeout(() => {
      setOpenUploadOptionProduct(true);
    }, 500);
  };
  const showUpdateDialog = (item: IProduct) => {
    setSelectedItem({
      pkId: item.pkId ?? 0,
      productName: item.productName,
      barcode: item.barcode,
      description: item.description,
      state: item.state
    });
    setTimeout(() => {
      setOpenUpdateDialog(true);
    }, 500);
  };
  const showDialogFeature = (item: IProduct) => {
    setSelectedItem({
      barcode: item.barcode,
      item1: item.item1 ?? '',
      item2: item.item2 ?? '',
      item3: item.item3 ?? '',
      item4: item.item4 ?? '',
      item5: item.item5 ?? '',
      item6: item.item6 ?? '',
      item7: item.item7 ?? '',
      item8: item.item8 ?? '',
      item9: item.item9 ?? '',
      item10: item.item10 ?? ''
    });
    setTimeout(() => {
      setOpenFeatureDialog(true);
    }, 500);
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
  const showDialogProductShop = (item: IProduct) => {
    setSelectedItem(
      {
        barcode: item.barcode,
        shopId: item.shopId,
        realCost: 0,
        discart: 0
      }
    )
    setTimeout(() => {
      setOpenInsertCostProductShopDialog(true);
    }, 1000);
  }
  const showDialogCostProductShop = () => {
    setSelectedItem(
      {
        barcode: '',
        shopId: shops[0]?.pkId ?? 0,
        realCost: 0
      }
    )
    setTimeout(() => {
      setOpenUpdateCostProductForShop(true);
    }, 1000);
  }
  const showDialogDiscountProductShop = () => {
    setSelectedItem(
      {
        barcode: '',
        shopId: shops[0]?.pkId,
        discart: 0
      }
    )
    setTimeout(() => {
      setOpenUpdateDiscountProductForShop(true);
    }, 1000);
  }
  const showDialogDelete = (item: IProduct) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const onSubmit = () => {
    setOpenDialog(false);
    setOpenUpdateDialog(false);
    setOpenFeatureDialog(false)
    setOpenInsertCostProductShopDialog(false)
    setOpenUpdateCostProductDialog(false)
    setOpenUpdateCostProductForShop(false)
    setOpenUpdateDiscountProductForShop(false)
    setOpenUpdateDiscountProductDialog(false)
    getProductsApi();
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'product');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsApi();
    getProductsOptionApi();
    getShopsApi();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialog,
    openUpdateDialog,
    openFeatureDialog,
    openInsertCostProductShopDialog,
    openUpdateCostProductDialog,
    openUpdateDiscountProductDialog,
    openUploadInsertProduct,
    openUploadCostProduct,
    openUploadDiscountProduct,
    openUploadOptionProduct,
    openUpdateCostProductForShop,
    openUpdateDiscountProductForShop,
    deleteDialog,
    pageCount,
    payload,
    dataFilter,
    products,
    productsBrand,
    productsType,
    shops,
    paginationModel,
    setPayload,
    setPaginationModel,
    setOpenDialog,
    setOpenUpdateDialog,
    setOpenFeatureDialog,
    setOpenInsertCostProductShopDialog,
    setOpenUpdateCostProductDialog,
    setOpenUpdateDiscountProductDialog,
    setOpenUploadInsertProduct,
    setOpenUploadCostProduct,
    setOpenUploadDiscountProduct,
    setOpenUploadOptionProduct,
    setOpenUpdateCostProductForShop,
    setOpenUpdateDiscountProductForShop,
    selectedItem,
    setFile,
    setOpenFilterBox,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    showDialogCostProduct,
    showDialogDiscountProduct,
    showDialogProductShop,
    showUploadInsertProduct,
    showUploadCostProduct,
    showUploadDiscountProduct,
    showUploadOptionProduct,
    showDialogCostProductShop,
    showDialogDiscountProductShop,
    onSubmit,
    showUpdateDialog,
    showDialogFeature,
    addProduct,
    getProductsApi
  };
};

export default useProductApiHook;