import { apiClient } from '@/services/axios/apiClient';
import { Result } from '@/types/Common/Result';
import { MeskenTipiBo } from '@/types/ViewObjects/BusinnesObjects/MeskenTipiBo';
import useSWR from 'swr';

export const useGetMeskenTipi = () => {
    return useSWR<Result<Array<MeskenTipiBo>>, any>(
        `/MeskenTipi`,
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
