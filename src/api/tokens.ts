// Access token of the Social Network API (it-incubator APIHub): no cookies, a Bearer token in localStorage
const ACCESS_TOKEN_KEY = 'sn-access-token'

export const accessToken = {
    get: () => localStorage.getItem(ACCESS_TOKEN_KEY),
    save: (token: string) => localStorage.setItem(ACCESS_TOKEN_KEY, token),
    clear: () => localStorage.removeItem(ACCESS_TOKEN_KEY)
}
