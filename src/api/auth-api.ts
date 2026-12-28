import {instance, APIResponseType, ResultCodeForCapcthaEnum, ResultCodesEnum} from "./api";
import {accessToken} from './tokens';

type MeResponseDataType = {
    id: number
    email: string
    login: string
}
type LoginResponseDataType = {
    accessToken: string
}

export const authAPI = {
    me() {
        return instance.get<APIResponseType<MeResponseDataType>>(`auth/me`).then(res => res.data);
    },
    // login and password of your APIHub card; asks for the longest token (3 days) and keeps it
    login(login: string, password: string, captcha: null | string = null, captchaId: null | string = null) {
        return instance.post<APIResponseType<LoginResponseDataType, ResultCodesEnum | ResultCodeForCapcthaEnum>>(`auth/simple/login`, {
            login,
            password,
            rememberMe: true,
            accessTokenTTL: '3d',
            captcha: captcha || undefined,
            captchaId: captchaId || undefined
        })
            .then(res => {
                if (res.data.resultCode === ResultCodesEnum.Success) {
                    accessToken.save(res.data.data.accessToken)
                }
                return res.data
            });
    },
    // the access token simply stays valid until it expires
    logout() {
        accessToken.clear()
    }
}
