import { Button, ButtonProps } from 'antd';
import { FunctionComponent } from 'react';

interface BaseButtonProps extends ButtonProps {}

const BaseButton: FunctionComponent<BaseButtonProps> = (props) => {
    return <Button {...props} />;
};

export default BaseButton;
