import {ResultCodeForCapcthaEnum, ResultCodesEnum} from "../api/api";
import {stopSubmit} from "redux-form";
import {authAPI} from '../api/auth-api';
import {accessToken} from '../api/tokens';
import {securityAPI} from '../api/security-api';
import {BaseThunkType, InferActionsTypes} from './redux-store';
import {Action} from 'redux';
import {FormAction} from 'redux-form/lib/actions';

let initialState = {
    userId: null as (number | null),
    email: null as string | null,
    login: null as string | null,
    isAuth: false,
    captchaUrl: null as string | null, // if null, then captcha is not required
    captchaId: null as string | null // sent back with the captcha symbols
};

const authReducer = (state = initialState, action: ActionsType): InitialStateType => {
    switch (action.type) {
        case 'SN/auth/SET_USER_DATA':
        case 'SN/auth/GET_CAPTCHA_URL_SUCCESS':
            return {
                ...state,
                ...action.payload
            }
        default:
            return state;
    }
}

export const actions = {
    setAuthUserData: (userId: number | null, email: string | null, login: string | null, isAuth: boolean) => ({
        type: 'SN/auth/SET_USER_DATA', payload: {userId, email, login, isAuth}
    } as const),
    getCaptchaUrlSuccess: (captchaUrl: string | null, captchaId: string | null) => ({
        type: 'SN/auth/GET_CAPTCHA_URL_SUCCESS', payload: {captchaUrl, captchaId}
    } as const)
}

export const getAuthUserData = (): ThunkType => async (dispatch) => {
    try {
        let meData = await authAPI.me()
        if (meData.resultCode === ResultCodesEnum.Success) {
            let {id, login, email} = meData.data;
            dispatch(actions.setAuthUserData(id, email, login, true))
        }
    } catch (e) {
        // 401: the stored token expired (it lives 3 days) — drop it and start as anonymous
        // instead of hanging on the preloader
        accessToken.clear()
        dispatch(actions.setAuthUserData(null, null, null, false))
    }
}

export const login = (login: string, password: string, captcha: string): ThunkType => async (dispatch, getState) => {
    const {captchaId, captchaUrl} = getState().auth
    let data = await authAPI.login(login, password, captcha, captchaId);
    if (data.resultCode === ResultCodesEnum.Success) {
        // success, get auth data
        dispatch(actions.getCaptchaUrlSuccess(null, null))
        dispatch(getAuthUserData())
    } else {
        // a captcha is checked once: after a failed attempt it needs a new one
        if (data.resultCode === ResultCodeForCapcthaEnum.CaptchaIsRequired || captchaUrl) {
            dispatch(getCaptchaUrl());
        }

        let message = data.messages.length > 0 ? data.messages[0] : "Some error";
        dispatch(stopSubmit("login", {_error: message}));
    }
}

export const getCaptchaUrl = (): ThunkType => async (dispatch) => {
    const data = await securityAPI.getCaptchaUrl()
    dispatch(actions.getCaptchaUrlSuccess(data.url, data.captchaId))
}

export const logout = (): ThunkType => async (dispatch: any) => {
    authAPI.logout()
    dispatch(actions.setAuthUserData(null, null, null, false))
}

export default authReducer;

export type InitialStateType = typeof initialState;
type ActionsType = InferActionsTypes<typeof actions>
type ThunkType = BaseThunkType<ActionsType | FormAction>
