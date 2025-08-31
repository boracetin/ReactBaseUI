import { DataFilterModelView } from '@/types/Common/DataFilterModel/DataFilterModelView';
import { TableColumnType, TableProps } from 'antd';

interface FilterSetting {
    type: string;
    operator: string;
    notShowSearch?: boolean;
    dataSearchIndex?: string;
}

interface FilterSettings {
    filterSettings?: FilterSetting;
}
interface DynamicDataTableProps<T extends object> extends TableProps<T> {
    defaultFilterModel: DataFilterModelView;
    dataSource: Array<T>;
    totalRowCount?: number;
    loading?: boolean;
    columns: CustomTableColumnsType<T>;
    handleFilterChange?: (e: DataFilterModelView) => void;
    isMultipleSelection?: boolean;
    rowSelectionDisabled?: boolean;
    uniqueTableName: string;
}
type CustomTableColumnType<T> = TableColumnType<T> & FilterSettings;
type CustomTableColumnsType<T> = CustomTableColumnType<T>[];
interface DynamicDataTableModalRef {
    close: () => void;
    getSelectedRows: () => React.Key[];
}

export type {
    FilterSetting,
    FilterSettings,
    DynamicDataTableProps,
    CustomTableColumnType,
    CustomTableColumnsType,
    DynamicDataTableModalRef,
};
