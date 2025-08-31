import { Checkbox, CheckboxProps } from 'antd';
import { FunctionComponent } from 'react';

interface BaseCheckboxProps extends CheckboxProps {}

const BaseCheckbox: FunctionComponent<BaseCheckboxProps> = (props) => {
    return <Checkbox {...props} />;
};

export default BaseCheckbox;
