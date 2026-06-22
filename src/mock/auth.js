/**
 * [配置] 模拟身份验证接口数据
 */

export const loginMock = (username, password) => {
  if (username === 'admin' && password === '123456') {
    return {
      code: 200,
      msg: "登录成功",
      data: {
        token: "mock-jwt-token-" + Date.now(),
        userInfo: {
          id: "1",
          username: "admin",
          role: "super_admin",
          name: "管理员"
        }
      }
    };
  } else {
    return {
      code: 401,
      msg: "用户名或密码错误",
      data: null
    };
  }
};

export const logoutMock = () => {
  return {
    code: 200,
    msg: "退出成功",
    data: null
  };
};

export const getUserInfoMock = () => {
  return {
    code: 200,
    msg: "获取成功",
    data: {
      id: "1",
      username: "admin",
      role: "super_admin",
      name: "管理员"
    }
  };
};
