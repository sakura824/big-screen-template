import { loginMock, logoutMock, getUserInfoMock } from '@/mock/auth';

/**
 * [MOCK] 模拟请求延迟封装
 */
const mockRequest = (mockFn, ...args) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockFn(...args));
    }, 500);
  });
};

export const AuthAPI = {
  /**
   * [MOCK] 登录接口
   */
  login(data) {
    console.log('[API] 发起登录请求', data);
    return mockRequest(loginMock, data.username, data.password);
  },

  /**
   * [MOCK] 退出登录接口
   */
  logout() {
    console.log('[API] 发起退出请求');
    return mockRequest(logoutMock);
  },

  /**
   * [MOCK] 获取用户信息接口
   */
  getUserInfo() {
    console.log('[API] 获取用户信息');
    return mockRequest(getUserInfoMock);
  }
};
