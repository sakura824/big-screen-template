import { AuthAPI } from '@/api/auth';

const state = {
  token: sessionStorage.getItem('token') || '',
  userInfo: null
};

const getters = {
  token: state => state.token,
  userInfo: state => state.userInfo,
  userName: state => state.userInfo?.username || '管理员',
  isLoggedIn: state => !!state.token
};

const mutations = {
  SET_TOKEN: (state, token) => {
    state.token = token;
    sessionStorage.setItem('token', token);
  },
  SET_USER_INFO: (state, info) => {
    state.userInfo = info;
  },
  CLEAR_AUTH: (state) => {
    state.token = '';
    state.userInfo = null;
    sessionStorage.removeItem('token');
  }
};

const actions = {
  async login({ commit }, userInfo) {
    try {
      const res = await AuthAPI.login(userInfo);
      if (res.code === 200) {
        commit('SET_TOKEN', res.data.token);
        commit('SET_USER_INFO', res.data.userInfo);
        return Promise.resolve();
      } else {
        return Promise.reject(new Error(res.msg));
      }
    } catch (error) {
      return Promise.reject(error);
    }
  },

  async logout({ commit }) {
    try {
      await AuthAPI.logout();
      commit('CLEAR_AUTH');
      return Promise.resolve();
    } catch (error) {
      // 即使接口失败也清除本地状态
      commit('CLEAR_AUTH');
      return Promise.resolve();
    }
  }
};

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
};
