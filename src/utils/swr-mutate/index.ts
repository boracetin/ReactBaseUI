import { cache } from 'swr/_internal';
import { mutate as globalMutate } from 'swr';

const cleanCacheOfSwr = (keyOfFetcher: string) => {
    for (const key of cache.keys()) {
        if (typeof key === 'string' && key.includes(keyOfFetcher)) {
            globalMutate(key);
        }
    }
};
export default cleanCacheOfSwr;
