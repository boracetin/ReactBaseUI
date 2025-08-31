import { Select, SelectProps, Spin } from 'antd';
import { t } from 'i18next';
import _ from 'lodash';
import { FunctionComponent, useCallback, useEffect, useState } from 'react';
import { ValueType } from './type';

interface DebounceSelectProps extends SelectProps {
    pageSize?: number;
    otherParams?: object;
    pageNumber?: number;
    fetcherFunction: (
        currentVal: number[] | null,
        searchText?: string | null,
        pageNumber?: number,
        pageSize?: number,
        otherParams?: object
    ) => Promise<ValueType[]>;
}

const DebounceSelect: FunctionComponent<DebounceSelectProps> = (props) => {
    const {
        fetcherFunction,
        pageNumber = 1,
        otherParams,
        pageSize = 10,
        ...selectProps
    } = props;

    const [options, setOptions] = useState<ValueType[] | undefined>();
    const debounceTimeout = 800;
    const jsonObject = JSON.stringify(props.otherParams);

    const debounceFetcher = useCallback(
        _.debounce(
            (
                currentVal: number[] | null,
                searchText?: string | null,
                pageNumber?: number,
                pageSize?: number,
                otherParams?: object,
                isForceFetch: boolean = false
            ) => {
                var isHaveCurrentValInOptions: boolean = false;
                currentVal?.forEach((x) => {
                    if (!options?.some((item) => item.value === x)) {
                        isHaveCurrentValInOptions = true;
                    }
                });

                if (
                    //Burayı Eğer Default Değer Gözüksün istersek ekleyeceğiz ama 2 kere Fetch atmasına neden olacak!!

                    !isHaveCurrentValInOptions &&
                    !searchText &&
                    !isForceFetch
                ) {
                    return;
                }

                fetcherFunction(
                    currentVal,
                    searchText,
                    pageNumber,
                    pageSize,
                    otherParams
                )
                    .then((res) => {
                        const uniqResult = _.uniqBy(res, 'value');
                        setOptions(uniqResult);
                    })
                    .catch((e) => {
                        console.error('Fetcher function error', e);
                    });
            },
            debounceTimeout
        ),
        [fetcherFunction, debounceTimeout, jsonObject]
    );
    useEffect(() => {
        let val: number[] = props.value ?? [];
        if (!Array.isArray(props.value)) {
            val = [props.value];
        }
        debounceFetcher(
            val,
            null,
            props.pageNumber,
            props.pageSize,
            props.otherParams
        );
        return () => {
            debounceFetcher.cancel();
        };
    }, [props.value, jsonObject]);

    return (
        <Select
            {...selectProps}
            notFoundContent={
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {t('Search')}
                </div>
            }
            dropdownRender={(menu) => (
                <>
                    {props.loading ? (
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Spin />
                        </div>
                    ) : (
                        menu
                    )}
                </>
            )}
            autoClearSearchValue={true}
            onClear={() => {
                debounceFetcher(
                    [],
                    null,
                    props.pageNumber,
                    props.pageSize,
                    props.otherParams,
                    true
                );
            }}
            onSearch={(searchText: string) => {
                debounceFetcher(
                    [],
                    searchText,
                    props.pageNumber,
                    props.pageSize,
                    props.otherParams,
                    true
                );
            }}
            labelRender={(e) => {
                if (
                    props.loading ||
                    (e?.label == undefined && Number(e?.value) > 0)
                ) {
                    return <Spin />;
                }
                return e.label;
            }}
            filterOption={false}
            showSearch
            allowClear
            options={options}
        ></Select>
    );
};

export default DebounceSelect;
