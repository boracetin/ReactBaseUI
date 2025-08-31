export type ValueType<T = any> = {
    key?: string;
    label: React.ReactNode | string;
    selectedLabel?: React.ReactNode | string;
    value: string | number;
    item?: T | object | null;
};
