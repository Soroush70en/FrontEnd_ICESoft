import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/e-papers/core/service';
import {toast} from 'react-toastify';
import {initEPaper, initEPaperPayload} from '@/app/modules/e-papers/core/content';
import DataFilterFile from '@/core/content/filterData.json';
import {IEPaper, IEPaperPayload} from '@/app/modules/e-papers/core/model';
import {initApPayload} from '@/app/modules/access-points/core/content';
import {apis as productsApi} from '@/app/modules/product/core/service';
import {apis as apApis} from '@/app/modules/access-points/core/service';
import {IProduct} from '@/app/modules/product/core/model/product.ts';
import {IAP} from '@/app/modules/access-points/core/model';

const useEPaperApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IEPaper>(initEPaper);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [ePapers, setEPapers] = useState<IEPaper[] | []>([]);
  const [products, setProducts] = useState<IProduct[] | []>([]);
  const [aps, setAps] = useState<IAP[] | []>([]);
  const [payload, setPayload] = useState<IEPaperPayload>({
    ...initEPaperPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- mutation --------------------------------
  const {mutate: getEPaper} = useMutation(apis.ePapers.get);
  const {mutate: deleteEPaper} = useMutation(apis.ePapers.delete);
  const {mutate: getProducts} = useMutation(productsApi.products.get);
  const {mutate: getAps} = useMutation(apApis.ap.get);
  
  // ------------------------- methods --------------------------------
  const getEPapers = () => {
    setLoading(true);
    getEPaper({...payload}, {
      onSuccess: (response) => {
        setEPapers(response.data?.data?.data);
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
  const getProductsApi = () => {
    setLoading(true);
    const payload = {
      brandId: null,
      typeId: null,
      tempId: null,
      name: null,
      barcode: null,
      state: true,
      page: 1,
      perPage: 10000
    };
    getProducts({...payload}, {
      onSuccess: (response) => {
        setProducts(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const getApsApi = () => {
    setLoading(true);
    getAps({...initApPayload, page: 1, perPage: 1000}, {
      onSuccess: (response) => {
        setAps(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const addEPaper = () => {
    setMode('Insert');
    setSelectedItem({...initEPaper, fk_Product: products[0].pkId, fk_AP: aps[0].pkId});
    console.log({...initEPaper, fk_Product: products[0].pkId, fk_AP: aps[0].pkId}, 'init');
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const updateEPaper = (item: IEPaper) => {
    setMode('Update');
    setSelectedItem({...item});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getEPapers();
  };
  
  const showDialogDelete = (item: IEPaper) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteEPaper(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getEPapers();
        }
      });
    }
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'brand');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsApi();
    getApsApi();
    getEPapers();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    ePapers,
    payload,
    setPayload,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    products,
    aps,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getEPapers,
    updateEPaper,
    addEPaper
  };
};

export default useEPaperApiHook;