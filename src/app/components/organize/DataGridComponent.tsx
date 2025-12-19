/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Card, FormControl, MenuItem, Select, SelectChangeEvent, Typography, useMediaQuery, useTheme } from '@mui/material';
import { DataGrid, GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import * as React from 'react';
import { gridPageCountSelector, useGridApiContext, useGridSelector, gridPageSizeSelector, gridPageSelector } from '@mui/x-data-grid';
import MuiPagination from '@mui/material/Pagination';
import {
  getDataGridStyles,
  getDataGridContainerStyles,
  getDataGridSelectStyles,
} from '../../../_metronic/partials/layout/theme-mode/styled/DataGrid.styles';
import { useThemeMode } from '../../../_metronic/partials/layout/theme-mode/ThemeModeProvider';
import { usePagination } from '../../context/PaginationContext';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FilterButton from '../molecule/FilterButton';
import CustomButtonWithIcon from '../molecule/CustomButtonWithIcon';
import { SolarAddCircleLineDuotone } from '../../Iconify/SolarAddCircleLineDuotone';
import { getTypographyStyle, TypographyStyles } from '../../../_metronic/partials/layout/theme-mode/styled/Common.styles';

type DataGridComponentProps<T> = {
  tableVarient: T[];
  columns: GridColDef[];
  rowIdKey: keyof T;
  headerMainTitle: string;
  dataKindTitle?: string;
  dataTotalNumber?: number;
  gridId: string;
  withCustomButton?: boolean;
  withFilterButton?: boolean;
  customButtonTitle?: string;
  customButtonIcon?: React.ReactNode;
  disabledButton?: boolean;
  showPagination?: boolean;
  handleFilterClick?: () => void;
  handleCustomButtonClick?: () => void;
  onPageModelChange?: (model: GridPaginationModel) => void;
};

function Pagination({
  page,
  onPageChange,
  pageSize,
  onPageSizeChange,
}: {
  page: number;
  onPageChange: (event: React.ChangeEvent<unknown>, newPage: number) => void;
  pageSize: number;
  onPageSizeChange: (event: SelectChangeEvent<number>) => void;
}) {
  const apiRef = useGridApiContext();
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      display="flex"
      flexDirection={{ xs: 'column', sm: 'row-reverse' }}
      alignItems="center"
      width={'100%'}
      justifyContent="space-between"
      gap={2}
      p={{ xs: 1, sm: 2 }}
    >
      <MuiPagination
        color="primary"
        count={pageCount}
        page={page + 1}
        onChange={(event, newPage) => {
          onPageChange(event, newPage - 1);
        }}
        size={isMobile ? 'small' : 'medium'}
        showFirstButton
        showLastButton
        siblingCount={2}
        boundaryCount={1}
      />

      <FormControl sx={{ width: { xs: '100%', sm: 'auto' } }}>
        <Select sx={getDataGridSelectStyles()} value={pageSize} onChange={onPageSizeChange} IconComponent={KeyboardArrowDownIcon}>
          {[5, 10, 20].map((size) => (
            <MenuItem key={size} value={size}>
              {size}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}

function CustomPagination(props: { className?: string; gridId: string }) {
  const apiRef = useGridApiContext();
  const pageSize = useGridSelector(apiRef, gridPageSizeSelector);
  const page = useGridSelector(apiRef, gridPageSelector);
  const { setPaginationState } = usePagination();

  const handlePageSizeChange = (event: SelectChangeEvent<number>) => {
    const newPageSize = event.target.value as number;
    apiRef.current.setPageSize(newPageSize);
    apiRef.current.resetRowHeights();

    setPaginationState(props.gridId, {
      pageSize: newPageSize,
      page: page,
    });
  };

  return (
    <Pagination
      page={page}
      pageSize={pageSize}
      onPageChange={(event, newPage) => {
        apiRef.current.setPage(newPage);
        setPaginationState(props.gridId, {
          page: newPage,
          pageSize: pageSize,
        });
      }}
      onPageSizeChange={handlePageSizeChange}
      {...props}
    />
  );
}

const DataGridComponent = <T,>({
  columns,
  disabledButton = false,
  tableVarient,
  rowIdKey,
  headerMainTitle,
  dataTotalNumber,
  dataKindTitle,
  gridId,
  withFilterButton = true,
  withCustomButton = true,
  handleFilterClick,
  handleCustomButtonClick,
  customButtonTitle,
  onPageModelChange,
  customButtonIcon = <SolarAddCircleLineDuotone />,
  showPagination = true,
}: DataGridComponentProps<T>) => {
  const { mode } = useThemeMode();
  const dataGridStyles = getDataGridStyles(mode);
  const { getPaginationState, resetPaginationState } = usePagination();

  const { page, pageSize } = getPaginationState(gridId);
  React.useEffect(() => {
    resetPaginationState(gridId);
  }, [gridId]);
  return (
    <>
      <Card>
        <Box sx={{ p: '16px', }} display={'flex'} flexDirection={'row'} justifyContent={'space-between'}>
          <Box display={'flex'} flexDirection={'column'} gap={'4px'}>
            <Typography style={getTypographyStyle('h5', 'EXTRABOLD')}>{headerMainTitle}</Typography>
            {dataKindTitle && <Typography style={TypographyStyles.body1}>{`نمایش ${dataTotalNumber || 0} ${dataKindTitle}`}</Typography>}
          </Box>
          <Box gap={'16px'} display={'flex'} flexDirection={'row'}>
            {withFilterButton && <FilterButton onClick={handleFilterClick} />}
            {withCustomButton && (
              <CustomButtonWithIcon
                buttonTitle={customButtonTitle}
                onClick={handleCustomButtonClick}
                startIcon={customButtonIcon}
                disabled={disabledButton}
              />
            )}
          </Box>
        </Box>
      </Card>
      <Box sx={{ ...getDataGridContainerStyles(), mt: '16px', mx: 0,mb: '16px'}}>
        <DataGrid
          autoHeight
          rowHeight={88}
          disableRowSelectionOnClick
          rows={tableVarient || []}
          columns={columns}
          disableColumnFilter={false}
          getRowId={(row) => row[rowIdKey] as string}
          rowCount={typeof dataTotalNumber === 'number' ? dataTotalNumber : (tableVarient ? tableVarient.length : 0)}
          paginationMode={typeof dataTotalNumber === 'number' ? 'server' : 'client'}
          onPaginationModelChange={(model) => {
            if (onPageModelChange) {
              onPageModelChange(model);
            }
          }}
          slots={{
            pagination: showPagination ? (props) => <CustomPagination {...props} gridId={gridId} /> : undefined,
          }}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: pageSize || 5,
                page: page || 0,
              },
            },
          }}
          pageSizeOptions={[5, 10, 20]}
          pagination={showPagination ? true : undefined}
          hideFooterPagination={!showPagination}
          localeText={{
            noRowsLabel: 'رکوردی یافت نشد',
          }}
          sx={dataGridStyles.MuiDataGrid.styleOverrides.root}
        />
      </Box>
    </>
  );
};

export default DataGridComponent;
