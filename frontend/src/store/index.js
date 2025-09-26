import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    isAuthenticated: false
  },
  mutations: {
    setAuth(state, value) {
      state.isAuthenticated = value;
    }
  },
  actions: {
    login({ commit }, { username, password }) {
      if (username === 'admin' && password === 'admin') {
        commit('setAuth', true);
        return true;
      }
      return false;
    },
    logout({ commit }) {
      commit('setAuth', false);
    }
  },
  modules: {
  }
})
