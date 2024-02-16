import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/products/core/service';
import {toast} from 'react-toastify';
import {
  IFeatureProduct,
  IProduct,
  IProductPayload,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';
import {initProduct, initProductPayload} from '@/app/modules/products/core/content/product.ts';
import {IProductOption} from '@/app/modules/products/core/model/productOption.ts';
import DataFilterFile from '@/core/content/filterData.json';

const useProductApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openUpdateDialog, setOpenUpdateDialog] = useState<boolean>(false);
  const [openFeatureDialog, setOpenFeatureDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<IProduct | IUpdateProductProfile | IFeatureProduct>(initProduct);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [products, setProducts] = useState<IProduct[] | []>([]);
  const [productsType, setProductsType] = useState<IProductOption[] | []>([]);
  const [productsBrand, setProductsBrand] = useState<IProductOption[] | []>([]);
  const [payload, setPayload] = useState<IProductPayload>({
    ...initProductPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- mutation --------------------------------
  const {mutate: getProducts} = useMutation(apis.products.get);
  const {mutate: deleteProduct} = useMutation(apis.products.delete);
  const {mutate: getProductsType} = useMutation(apis.productType.get);
  const {mutate: getProductsBrand} = useMutation(apis.productBrand.get);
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
  const addProduct = () => {
    setSelectedItem({...initProduct, fk_PBrand: productsBrand[0]?.pkId, fk_PType: productsType[0]?.pkId});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const showUpdateDialog = (item: IProduct) => {
    setSelectedItem({
      pkId: item.pkId ?? 0,
      name: item.name,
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
  
  const onSubmit = () => {
    setOpenDialog(false);
    setOpenUpdateDialog(false);
    setOpenFeatureDialog(false)
    getProductsApi();
  };
  
  const showDialogDelete = (item: IProduct) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if ((selectedItem as IProduct)?.pkId) {
      deleteProduct((selectedItem as IProduct)?.pkId ?? 0, {
        onSuccess: () => {
          toast.success(`  محصول${(selectedItem as IProduct).name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getProductsApi();
        }
      });
    }
  };
  const dataFilter = DataFilterFile.find(item => item.page === 'product');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsApi();
    getProductsOptionApi();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    openUpdateDialog,
    openFeatureDialog,
    deleteDialog,
    pageCount,
    payload,
    dataFilter,
    products,
    productsBrand,
    productsType,
    paginationModel,
    setPayload,
    setPaginationModel,
    setOpenDialog,
    setOpenUpdateDialog,
    setOpenFeatureDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    showUpdateDialog,
    showDialogFeature,
    addProduct,
    getProductsApi
  };
};

export default useProductApiHook;