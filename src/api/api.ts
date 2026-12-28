import axios from "axios";
import {UserType} from '../types/types';
import {accessToken} from './tokens';

// API key of your APIHub card — only for local development (.env.development.local, see .env.example).
// The deployed site is recognised by its domain set in the card and must not send the key.
const apiKey = process.env.REACT_APP_API_KEY

export const instance = axios.create({
    baseURL: 'https://social-network.it-incubator.app/api/1.0/'
});

// no cookies any more: every request carries the access token
instance.interceptors.request.use(config => {
    if (apiKey) {
        config.headers['API-KEY'] = apiKey
    }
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
