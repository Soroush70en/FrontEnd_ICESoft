import {DataGrid} from '@mui/x-data-grid/DataGrid';
import {DataTableProps} from '@/core/models';


const DataTable = ({
  rows,
  columns,
  rowCountState,
  handlePaginationModelChange,
  paginationModel,
  isLoading
}: DataTableProps) => {
  return (
    <div style={{height: 300, width: '100%'}}>
      <DataGrid
        loading={isLoading}
        rows={rows}
        columns={columns}
        disableColumnMenu
        checkboxSelection
        rowCount={rowCountState}
        paginationMode="server"
        paginationModel={paginationModel}
        onPaginationModelChange={handlePaginationModelChange}
      />
    </div>
  );
}

export default DataTable;
