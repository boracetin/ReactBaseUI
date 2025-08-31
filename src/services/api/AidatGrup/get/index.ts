import { apiClient } from '@/services/axios/apiClient';
import { Result } from '@/types/Common/Result';
import { AidatGrupBo } from '@/types/ViewObjects/BusinnesObjects/AidatGrupBo';
import useSWR from 'swr';

export const useGetAidatGrup = () => {
    return useSWR<Result<Array<AidatGrupBo>>>(`/AidatGrup`, (url: string) =>
        apiClient
            .get(url)
            .then((res) => res.data)
            .catch((x) => {
                console.error(x);
                throw x;
            })
    );
};
