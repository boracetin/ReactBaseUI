import axios from 'axios';
import { User } from '@/stores/reducers/authSlice';
import { apiClientNoAuth } from './axios/apiClientNoAuth';
import { Result } from '@/types/Common/Result';

export interface LoginResponseDto {
    Token: string;
    CreatedDate: Date;
}

export interface LoginRequestDto {
    UserName: string;
    Password: string;
    SiteCode: string;
}

export class AuthService {
    static async login(
        email: string,
        password: string,
        sitecode: string
    ): Promise<Result<LoginResponseDto>> {
        const model: LoginRequestDto = {
            UserName: email,
            Password: password,
            SiteCode: sitecode,
        };
        var response = await apiClientNoAuth.post<Result<LoginResponseDto>>(
            '/User/login',
            model
        );
        return response.data;
    }

    static async getCurrentUser(): Promise<User> {
        const response = await apiClientNoAuth.get<User>('/auth/me');
        return response.data;
    }

    static async logout(): Promise<void> {
        await apiClientNoAuth.post('/auth/logout');
    }
}
