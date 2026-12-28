import {instance} from './api';

type GetCaptchaUrlResponseType = {
    url: string
    // sent back with the symbols; a captcha is checked once, right or wrong
    captchaId: string
}

export const securityAPI = {
    getCaptchaUrl() {
        return instance.get<GetCaptchaUrlResponseType>(`security/get-captcha-url`).then(res => res.data);
    }
}
