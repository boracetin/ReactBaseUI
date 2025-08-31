import { DrawerProps, ModalProps } from 'antd';
import React, { Dispatch, SetStateAction } from 'react';
import FormModal from './FormModal';
import FormDrawer from './FormDrawer';

export type DispatchWithCallback<A, S> = (
    value: A,
    callback: Callback<S>
) => void;

export type Callback<S> = (state: S) => void | (() => void | undefined);

export type PopUpFormProps<T extends boolean> = {
    isModal?: T;
    _handleModalOk: () => void;
    modalIsVisible: boolean;
    setModalIsVisible?: Dispatch<SetStateAction<boolean>>;
    setModalIsVisibleCallback?: DispatchWithCallback<
        React.SetStateAction<boolean>,
        boolean
    >;
    title: string | JSX.Element | null;
    componentStyle?: any;
    okText?: string | null;
    componentProps?: T extends true ? ModalProps : DrawerProps;
    children: React.ReactNode;
    isLoadingButtons?: boolean;
};

const Form: React.FC<PopUpFormProps<boolean>> = ({
    componentStyle,
    isModal = false,
    componentProps,
    children,

    ...props
}) => {
    if (isModal)
        return (
            <FormModal
                {...props}
                componentStyle={componentStyle}
                componentProps={componentProps as ModalProps}
            >
                {children}
            </FormModal>
        );
    return (
        <FormDrawer {...props} componentProps={componentProps as DrawerProps}>
            {children}
        </FormDrawer>
    );
};

export default Form;
