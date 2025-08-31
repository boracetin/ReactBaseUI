import { Col, Dropdown, MenuProps, Row, Table, TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocalStorageState } from 'ahooks';
import BaseCheckbox from '../checkbox/BaseCheckbox';

export interface BaseTableProps<T> extends TableProps<T> {
    uniqueTableName: string;
    showColumnChooser?: boolean;
}

const BaseTable = <T,>(props: BaseTableProps<T>): JSX.Element => {
    const { uniqueTableName, ...tableProps } = props;
    const { t } = useTranslation();
    const [selectedColums, setSelectedColums] = useLocalStorageState<
        string[] | undefined | null
    >(props?.uniqueTableName ?? 'DefaultBaseTable');

    const filteredColumns = useMemo(() => {
        if (
            !selectedColums ||
            selectedColums.length < 1 ||
            !props?.uniqueTableName
        ) {
            return props.columns || [];
        }

        return (props.columns || []).filter((col) => {
            const key = ('key' in col && col.key?.toString()) || '';
            return selectedColums.includes(key);
        });
    }, [props.columns, selectedColums]);

    const handleColumnToggle = (key: React.Key) => {
        const keyStr = key.toString();
        setSelectedColums((prev) => {
            const safePrev = prev ?? [];
            return safePrev.includes(keyStr)
                ? safePrev.filter((k) => k !== keyStr)
                : [...safePrev, keyStr];
        });
    };

    const items: MenuProps['items'] = useMemo(() => {
        if (props.columns) {
            return props.columns.map((x, index) => {
                const keyStr = x.key?.toString() ?? `column_${index}`;
                const text =
                    typeof x.title == 'string'
                        ? x.title
                        : x.key?.toString() ?? `column_${index}`;

                return {
                    label: (
                        <BaseCheckbox
                            checked={
                                !Array.isArray(selectedColums) ||
                                selectedColums.length === 0
                                    ? true
                                    : selectedColums.includes(keyStr)
                            }
                        >
                            {t(text)}
                        </BaseCheckbox>
                    ),
                    key: keyStr,
                };
            });
        }

        return [];
    }, [props.columns, selectedColums]);

    const menuProps: MenuProps = {
        items,
        onClick: (info) => {
            handleColumnToggle(info.key);
        },
    };

    return (
        <Row gutter={[8, 8]}>
            {props.uniqueTableName && props.showColumnChooser != false && (
                <Col xs={24}>
                    <Row>
                        <Col xs={8}></Col>

                        <Col xs={16}>
                            <Dropdown.Button
                                menu={menuProps}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'end',
                                }}
                            >
                                {t('Columns')}
                            </Dropdown.Button>
                        </Col>
                    </Row>
                </Col>
            )}
            <Col xs={24}>
                <Table {...tableProps} columns={filteredColumns} />
            </Col>
        </Row>
    );
};

export default BaseTable;
