import { Select, SelectProps, Spin } from 'antd';
import { FunctionComponent } from 'react';

interface BaseSelectProps extends SelectProps {}

const BaseSelect: FunctionComponent<BaseSelectProps> = (props) => {
    const { ...selectProps } = props;

    return (
        <Select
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
            labelRender={(e) => {
                if (
                    props.loading ||
                    (e?.label == undefined && Number(e?.value) > 0)
                ) {
                    return <Spin />;
                }
                return e.label;
            }}
            filterOption={(inputValue, option) =>
                typeof option?.label === 'string' &&
                option.label.toLowerCase().includes(inputValue.toLowerCase())
            }
            showSearch
            allowClear
            {...selectProps}
        />
    );
};

export default BaseSelect;
