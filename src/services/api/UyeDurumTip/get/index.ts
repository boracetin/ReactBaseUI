import { apiClient } from '@/services/axios/apiClient';
import { Result } from '@/types/Common/Result';
import { UyeDurumTipBo } from '@/types/ViewObjects/BusinnesObjects/UyeDurumTipBo';
import useSWR from 'swr';
const useGetUyeDurumTip = () => {
    return useSWR<Result<Array<UyeDurumTipBo>>, any>(
        `/UyeDurumTip`,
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

export { useGetUyeDurumTip };
