import {ReactNode} from 'react';
import {GridColDef, GridRowsProp} from '@mui/x-data-grid';
import {GridPaginationModel} from '@mui/x-data-grid/models/gridPaginationProps';

export type WithChildren = {
  children?: ReactNode
}

export interface DataTableProps {
  rows: GridRowsProp,
  columns: GridColDef[],
  rowCountState: number,
  paginationModel: GridPaginationModel,
  isLoading: boolean,
  handlePaginationModelChange: () => void,
}

export interface PaginationModel {
  page: number,
  perPage: number,
  total: number
}

export interface IPaginationText {
  from: number,
  to: number,
  count: number,
  page?: number
}
