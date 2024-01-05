import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/product/core/service';
import {toast} from 'react-toastify';
import {IProduct} from '@/app/modules/product/core/model/product.ts';
import {initProduct} from '@/app/modules/product/core/content/product.ts';
import {IProductOption} from '@/app/modules/product/core/model/productOption.ts';

const useProductApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IProduct>(initProduct);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [products, setProducts] = useState<IProduct[] | []>([]);
  const [productsType, setProductsType] = useState<IProductOption[] | []>([]);
  const [productsBrand, setProductsBrand] = useState<IProductOption[] | []>([]);
  // ------------------------- mutation --------------------------------
  const {mutate: getProducts} = useMutation(apis.products.get);
  const {mutate: deleteProduct} = useMutation(apis.products.delete);
  const {mutate: getProductsType} = useMutation(apis.productType.get);
  const {mutate: getProductsBrand} = useMutation(apis.productBrand.get);
  // ------------------------- methods --------------------------------
  const getProductsApi = () => {
    setLoading(true);
    const payload = {
      brandId: null,
      typeId: null,
      tempId: null,
      name: null,
      barcode: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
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
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateProduct = (item: IProduct) => {
    setMode('Update');
    setSelectedItem(item);
    setOpenDialog(true);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getProductsApi();
  };
  
  const showDialogDelete = (item: IProduct) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteProduct(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  محصول${selectedItem.name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getProductsApi();
        }
      });
    }
  };
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsApi();
    getProductsOptionApi();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    products,
    productsBrand,
    productsType,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    updateProduct,
    addProduct
  };
};

export default useProductApiHook;