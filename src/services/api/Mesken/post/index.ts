import { apiClient } from '@/services/axios/apiClient';
import { PagedResult } from '@/types/Common/PagedResult';
import { DataFilterModelView } from '@/types/Common/DataFilterModel/DataFilterModelView';
import { StringToHash } from '@/utils/string-helper';
import useSWR from 'swr';
import { GetAllMeskenListResponseDto } from '@/types/ViewObjects/MeskenView/Response/GetAllMeskenListResponseDto';
import useSWRMutation from 'swr/mutation';
import { Result } from '@/types/Common/Result';
import { MeskenBo } from '@/types/ViewObjects/BusinnesObjects/MeskenBo';

const getAllMeskenListMutateKey = '/Mesken/GetAllMeskenList';
function useGetAllMeskens(data: DataFilterModelView) {
    const key = `/Mesken/GetAllMeskenList/${StringToHash(
        JSON.stringify(data)
    )}`;

    return useSWR<PagedResult<Array<GetAllMeskenListResponseDto>>>(key, () =>
        apiClient
            .post<PagedResult<Array<GetAllMeskenListResponseDto>>>(
                '/Mesken/GetAllMeskenList',
                data
            )
            .then((res) => res.data)
    );
}

const useUpdateMesken = () => {
    return useSWRMutation<Result<boolean>, Error, string, MeskenBo>(
        `/Mesken`,
        async (url, { arg }) => {
            try {
                const response = await apiClient.put(url, arg);
                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        }
    );
};

export { useGetAllMeskens, getAllMeskenListMutateKey, useUpdateMesken };
