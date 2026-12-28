import axios from "axios";
import {UserType} from '../types/types';
import {accessToken} from './tokens';

export const instance = axios.create({
    baseURL: 'https://social-network.it-incubator.app/api/1.0/',
    headers: {
        // the key of your Social Network API card in APIHub, see .env.example
        "API-KEY": process.env.REACT_APP_API_KEY || ''
    }
});

// no cookies any more: every request carries the access token
instance.interceptors.request.use(config => {
    const token = accessToken.get()
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
})

export enum ResultCodesEnum {
    Success = 0,
    Error = 1
}

export enum ResultCodeForCapcthaEnum {
    CaptchaIsRequired = 10
}

export type GetItemsType = {
    items: Array<UserType>
    totalCount: number
    error: string | null
}
export type APIResponseType<D = {}, RC = ResultCodesEnum> = {
    data: D
    messages: Array<string>
    resultCode: RC
}
