import { ResultState } from '@/types/Enums/ResultState/ResultState';

export interface Result<T> {
    Data: T;
    IsSuccessfull: boolean;
    Message?: string;
    State: ResultState;
}
