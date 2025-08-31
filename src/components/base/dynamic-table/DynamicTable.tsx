import { DataFilterModelView } from '@/types/Common/DataFilterModel/DataFilterModelView';
import { QueryBuilderFilterRule } from '@/types/Common/DataFilterModel/QueryBuilderFilterRule';
import { TableProps } from 'antd';
import debounce from 'lodash/debounce';

import {
    forwardRef,
    Ref,
    useCallback,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from 'react';
import BaseInput from '../input/BaseInput';
import BaseTable from '../table/BaseTable';
import {
    CustomTableColumnType,
    DynamicDataTableModalRef,
    DynamicDataTableProps,
} from './type';

const DynamicDataTableInner = <T extends object>(
    props: DynamicDataTableProps<T>,
    ref: Ref<DynamicDataTableModalRef>
) => {
    const selectedRowKeysRef = useRef<React.Key[]>([]);

    const [filters, setFilters] = useState<DataFilterModelView>(
        props.defaultFilterModel
    );
    useImperativeHandle(ref, () => ({
        close,
        getSelectedRows,
    }));
    const close = () => {
        selectedRowKeysRef.current = [];
    };
    const getSelectedRows = () => {
        return selectedRowKeysRef?.current;
    };
    const debouncedHandler = useCallback(
        debounce((filters) => {
            props.handleFilterChange && props.handleFilterChange(filters);
        }, 800),
        []
    );
    useEffect(() => {
        debouncedHandler(filters);
    }, [filters]);

    const rowSelection: TableProps<T>['rowSelection'] = {
        onChange: (selectedRowKeys: React.Key[]) => {
            var selectedKeys = selectedRowKeys.filter((x) => x != undefined);
            selectedRowKeysRef.current = Array.from(
                new Set([...selectedRowKeysRef.current, ...selectedKeys])
            );
        },
    };

    const _handleFilterChange = (
        pageSize?: number | null,
        currentPage?: number | null,
        orderByFieldName?: string | null,
        isAsc?: boolean | null,
        searchInputTextValue?: string | null,
        searchInputIndexName?: string | null
    ) => {
        var model: DataFilterModelView = {
            OrderByField: orderByFieldName ?? filters.OrderByField,
            OrderByIsAsc: isAsc ?? filters.OrderByIsAsc,
            Page: currentPage ?? filters.Page,
            PageSize: pageSize ?? filters.PageSize,
            FilterQuery: filters.FilterQuery ?? { Condition: 'AND', Rules: [] },
        };
        if (searchInputIndexName) {
            const col = props.columns.find(
                (x) => x.key === searchInputIndexName
            );
            if (!col || !col.filterSettings) {
                console.error(
                    'Filter settings not found for column:',
                    searchInputIndexName
                );
                return;
            }
            var searchFilter: QueryBuilderFilterRule[] =
                filters?.FilterQuery?.Rules ?? [];
            const existingFilterIndex = searchFilter.findIndex(
                (x) => x.Field === searchInputIndexName
            );
            const newFilter: QueryBuilderFilterRule = {
                Field: searchInputIndexName,
                Value: [searchInputTextValue ?? ''],
                Operator: col.filterSettings.operator,
                Type: col.filterSettings.type,
            };
            if (existingFilterIndex !== -1) {
                searchFilter[existingFilterIndex] = newFilter;
            } else {
                searchFilter.push(newFilter);
            }

            model.FilterQuery && (model.FilterQuery.Rules = searchFilter);
        }
        setFilters(model);
    };

    const onChange: TableProps<T>['onChange'] = (
        pagination,
        _filter,
        sorter: any,
        _extra
    ) => {
        _handleFilterChange(
            pagination?.pageSize,
            pagination?.current,
            sorter?.field ?? props.defaultFilterModel.OrderByField,
            sorter?.order === 'ascend'
        );
    };

    const columnsWithInput = props.columns.map(
        (column: CustomTableColumnType<T>, _index: number) => ({
            ...column,
            title: column.filterSettings ? (
                <div>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {column?.title as string}
                    </div>
                    <BaseInput
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                        style={{ marginTop: 5 }}
                        onChange={(e) => {
                            _handleFilterChange(
                                undefined,
                                undefined,
                                undefined,
                                undefined,
                                e.target.value ?? '',
                                (column?.filterSettings
                                    ?.dataSearchIndex as string) ??
                                    (column.dataIndex as string)
                            );
                        }}
                    />
                </div>
            ) : (
                column?.title
            ),
        })
    );

    return (
        <BaseTable<T>
            loading={props.loading}
            rowSelection={
                props.rowSelectionDisabled
                    ? undefined
                    : {
                          type: props.isMultipleSelection
                              ? 'checkbox'
                              : 'radio',
                          ...rowSelection,
                      }
            }
            uniqueTableName={props.uniqueTableName}
            bordered
            rowKey={props.rowKey}
            columns={columnsWithInput}
            dataSource={props?.dataSource ?? []}
            pagination={{
                style: { padding: '8px' },
                position: ['bottomCenter'],
                total: props.totalRowCount,
                showSizeChanger: true,
            }}
            showSorterTooltip={false}
            onChange={onChange}
            tableLayout="fixed"
            size="small"
        ></BaseTable>
    );
};
const DynamicDataTable = forwardRef(DynamicDataTableInner) as <
    T extends object
>(
    props: DynamicDataTableProps<T> & { ref?: Ref<DynamicDataTableModalRef> }
) => React.ReactElement | null;

export default DynamicDataTable;
