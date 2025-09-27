<template>
  <v-app :style="{ background: '#ffffff' }">
    <v-container fill-height fluid class="d-flex align-center justify-center">
      <v-card class="pa-8" max-width="400" elevation="10" style="border-radius: 25px; background: #ffffff;">
        <v-row justify="center" class="mb-6">
          <v-avatar size="64" class="mb-2" color="#704232">
            <v-icon size="40" color="white">fas fa-utensils</v-icon>
          </v-avatar>
        </v-row>
        <v-row justify="center" class="mb-2">
          <span class="text-h5 font-weight-bold" style="color:#704232;">Dapur Bunda Bahagia</span>
        </v-row>
        <v-form @submit.prevent="handleLogin">
          <v-text-field
            v-model="username"
            label="Username"
            prepend-inner-icon="mdi-account"
            color="brown"
            outlined
            dense
            class="mb-4"
            background-color="#f3e5e1"
          ></v-text-field>
          <v-text-field
            v-model="password"
            label="Password"
            prepend-inner-icon="mdi-lock"
            type="password"
            color="brown"
            outlined
            dense
            class="mb-4"
            background-color="#f3e5e1"
          ></v-text-field>
          <v-btn color="#704232" dark block large class="mb-2" style="border-radius: 8px;" type="submit">Login</v-btn>
          <div v-if="error" class="red--text text-center mt-2">{{ error }}</div>
        </v-form>
      </v-card>
    </v-container>
  </v-app>
</template>

<script>
import { mapActions } from 'vuex';
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      error: ''
    }
  },
  methods: {
    ...mapActions(['login']),
    async handleLogin() {
      const success = await this.login({ username: this.username, password: this.password });
      if (success) {
        this.$router.push('/');
      } else {
        this.error = 'Username atau password salah';
      }
    }
  }
}
</script>

<style scoped>
.v-application {
  font-family: 'Poppins', 'Roboto', sans-serif;
}
</style>
