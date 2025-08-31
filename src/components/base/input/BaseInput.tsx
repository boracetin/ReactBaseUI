import { Input, InputProps } from 'antd';
import { FunctionComponent } from 'react';

interface BaseInputProps extends InputProps {}

const BaseInput: FunctionComponent<BaseInputProps> = (props) => {
    return <Input {...props}></Input>;
};

export default BaseInput;
