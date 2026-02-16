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
import {apis as productsApi} from '@/app/modules/products/core/service';
import {apis as apApis} from '@/app/modules/access-points/core/service';
import {apis as templatesApis} from '@/app/modules/templates/core/service';
import {IProduct} from '@/app/modules/products/core/model/product.ts';
import {IAP} from '@/app/modules/access-points/core/model';
import {initProductPayload} from '@/app/modules/products/core/content/product.ts';
import {initTemplatePayload} from '@/app/modules/templates/core/content';
import {ITemplate} from '@/app/modules/templates/core/model';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {apis as shopApi} from '@/app/modules/brands/core/service';
import {initShopPayload} from '@/app/modules/brands/core/content/shop.ts';

const useEPaperApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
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
  const [templates, setTemplates] = useState<ITemplate[] | []>([]);
  const [shops, setShops] = useState<IShop[] | []>([]);
  const [payload, setPayload] = useState<IEPaperPayload>({
    ...initEPaperPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getEPapers} = useMutation(apis.ePapers.get);
  const {mutate: deleteEPaper} = useMutation(apis.ePapers.delete);
  const {mutate: getProducts} = useMutation(productsApi.products.getByShopId);
  const {mutate: getAps} = useMutation(apApis.ap.get);
  const {mutate: getTemplates} = useMutation(templatesApis.template.get);
  const {mutate: getShops} = useMutation(shopApi.shops.get);
  // ------------------------- methods --------------------------------
  const getEPapersApi = () => {
    setLoading(true);
    getEPapers({...payload}, {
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
  const getTemplatesApi = () => {
    setLoading(true);
    const payload = {
      ...initTemplatePayload,
      page: 1,
      perPage: 10000
    };
    getTemplates({...payload}, {
      onSuccess: (response) => {
        setTemplates(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const getProductsApi = () => {
    setLoading(true);
    const payload = {
      ...initProductPayload,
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
    setSelectedItem({
      ...initEPaper,
      fk_ProductShop: products[0].pkId,
      fk_AP: aps[0].pkId,
      fk_Template: templates[0].pkId
    });
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  const updateEPaper = (item: IEPaper) => {
    setMode('Update');
    console.log(item, 'items')
    setSelectedItem({...item});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  const onSubmit = () => {
    setOpenDialog(false);
    getEPapersApi();
  };
  const showDialogDelete = (item: IEPaper) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteEPaper(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  سازمان/فروشگاه${selectedItem.name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getEPapersApi();
        }
      });
    }
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'brand');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getShopsApi();
    getProductsApi();
    getApsApi();
    getEPapersApi();
    getTemplatesApi();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    ePapers,
    shops,
    payload,
    setPayload,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    products,
    aps,
    templates,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getEPapersApi,
    updateEPaper,
    addEPaper
  };
};

export default useEPaperApiHook;