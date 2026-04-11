import { useAccessStore } from '@vben/stores';

/**
 * 跳转 OneID 登录页面
 * @param arg.oneIDUrl OneID 服务域名
 * @param arg.clinetId OneID 应用 client_id
 * @param arg.redirectUrl 登录成功后的回调地址
 */
export const goOneIDLogin = (arg: {
  oneIDUrl: string;
  clinetId: string;
  redirectUrl: string;
}) => {
  const { oneIDUrl, clinetId, redirectUrl } = arg;
  const clientID = `client_id=${clinetId}`;
  const redirectURL = `redirect_uri=${redirectUrl}`;
  const responseType = 'response_type=code';
  const oneIDLoginPath = '/esc-sso/oauth2.0/authorize';
  const origin = { origin: 'oneID' };
  const state = `state=${encodeURIComponent(JSON.stringify(origin))}`;
  window.location.href = `${oneIDUrl}${oneIDLoginPath}?${clientID}&${state}&${responseType}&${redirectURL}`;
};

/**
 * 跳转 OneID 退出页面
 */
export const goOneIDLogout = () => {
  const oneIDUrl = import.meta.env.VITE_ONEID_URL;
  const oneIDLogout = '/esc-sso/logout?service=';
  const accessStore = useAccessStore();
  accessStore.setAccessToken(null);
  accessStore.setRefreshToken(null);
  window.location.href =
    oneIDUrl + oneIDLogout + encodeURIComponent(location.href.split('?')[0]);
};

/**
 * OneID Code 无效或过期的错误码
 */
export const codeErrorExpired = [
  '00010201', // OneID-Code 码值无效或者过期
  '00010202', // OneID-Token 码值无效或者过期
];

/**
 * 判断当前 URL 是否是从 OneID 回调跳转回来的
 */
export const isRedirectOneid = (): boolean => {
  const params = getAllUrlParams(window.location.href);
  const stateRaw = params.state;
  const stateStr = Array.isArray(stateRaw) ? stateRaw[0] : stateRaw;
  if (stateStr && JSON.parse(decodeURIComponent(stateStr)).origin === 'oneID') {
    return true;
  }
  return false;
};

/**
 * 从 URL 中获取指定参数值
 */
export const getUrlValue = (key: string): string => {
  const params = getAllUrlParams(window.location.href);
  const val = params[key];
  if (Array.isArray(val)) {
    return val[val.length - 1] ?? '';
  }
  return val ?? '';
};

/**
 * 解析 URL 所有查询参数，返回对象
 */
const getAllUrlParams = (url: string): Record<string, string | string[]> => {
  let queryString = url ? url.split('?')[1] : window.location.search.slice(1);
  const obj: Record<string, string | string[]> = {};
  if (queryString) {
    queryString = queryString.split('#')[0];
    const arr = queryString.split('&');
    for (const item of arr) {
      const a = item.split('=');
      const paramName = a[0] as string;
      const paramValue = a[1]
        ? decodeURIComponent(a[1].replace(/\+/g, ' '))
        : undefined;
      if (obj[paramName]) {
        const existing = obj[paramName];
        if (typeof existing === 'string') {
          obj[paramName] = [existing];
        }
        (obj[paramName] as string[]).push(paramValue ?? '');
      } else {
        obj[paramName] = paramValue ?? '';
      }
    }
  }
  return obj;
};
