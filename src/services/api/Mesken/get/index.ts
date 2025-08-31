import { apiClient } from '@/services/axios/apiClient';
import { Result } from '@/types/Common/Result';
import { MeskenBo } from '@/types/ViewObjects/BusinnesObjects/MeskenBo';
import { MeskenUyeListView } from '@/types/ViewObjects/MeskenView/Response/MeskenUyeListView';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

const useGetMeskenById = (id: number) => {
    return useSWR<Result<MeskenBo>>(`Mesken/GetById?id=${id}`, (url: string) =>
        apiClient
            .get(url)
            .then((res) => res.data)
            .catch((x) => {
                console.error(x);
                throw x;
            })
    );
};

const useGetMeskenUyeByMeskenId = (id: number) => {
    return useSWR<Result<Array<MeskenUyeListView>>>(
        `Uye/GetUyeByMeskenId?id=${id}`,
        (url: string) =>
            apiClient
                .get(url)
                .then((res) => res.data)
                .catch((x) => {
                    console.error(x);
                    throw x;
                })
    );
};

const useGetMeskenByIdTrigger = () => {
    return useSWRMutation<Result<MeskenBo>, any, string, number>(
        'Mesken/GetById',
        (url: string, { arg }: { arg: number }) =>
            apiClient
                .get(`${url}?id=${arg}`)
                .then((res) => res.data)
                .catch((x) => {
                    console.error(x);
                    throw x;
                })
    );
};

export { useGetMeskenById, useGetMeskenByIdTrigger, useGetMeskenUyeByMeskenId };
