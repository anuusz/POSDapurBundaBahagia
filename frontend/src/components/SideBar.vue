<template>
  <v-navigation-drawer v-model="drawer" app color="white" mini-variant mini-variant-width="90">
      <v-avatar class="d-block text-center mx-auto mt-4" size="40">
          <v-icon color="#704232">fas fa-coffee</v-icon>
      </v-avatar>
      <v-list flat class="mt-4">
          <v-list-item-group v-model="selectedItem">
              <v-list-item v-for="(item, i) in items" :key="i" active-class="border" :ripple="false" @click="navigate(item)">
                  <v-list-item-content>
                      <v-icon>{{ item.icon }}</v-icon>
                      <v-list-item-subtitle align="center" class="mt-3 caption">{{ item.text }}</v-list-item-subtitle>
                  </v-list-item-content>
              </v-list-item>
          </v-list-item-group>
      </v-list>
      <div style="position: absolute; bottom: 20px; margin-left: auto; margin-right: auto; left:0; right:0; text-align: center;">
          <v-btn icon @click="handleLogout" style="margin-bottom:4px;"><v-icon>fas fa-sign-out-alt</v-icon></v-btn><br>
          <span class="caption" style="cursor:pointer;" @click="handleLogout">Logout</span>
      </div>
  </v-navigation-drawer>
</template>

<script>
import { mapActions } from 'vuex';
export default {
    data: () => ({
        selectedItem: 0,
        drawer: null,
        items: [
            {icon: 'fas fa-home', text:'Home', route: '/'},
            {icon: 'fas fa-hamburger', text:'Menu', route: '/menu'},
            {icon: 'fas fa-percent', text:'Promo', route: '/about'},
            {icon: 'fas fa-history', text:'History', route: '/history'},
        ],
    }),
    methods: {
        ...mapActions(['logout']),
        navigate(item) {
            if (item.route) {
                this.$router.push(item.route)
            }
        },
        handleLogout() {
            this.logout();
            this.$router.push('/login');
        }
    }
}
</script>

<style>
.border {
    margin-left: 8px;
    margin-right: 8px;
    background: #704232;
    border-radius: 20px;
    text-decoration: none;
}
.v-list-item-group .v-list-item--active {
    color: white !important;
}
.theme--light.v-list-item--active .v-list-item__subtitle, .theme--light.v-list-item .v-list-item__action-text {
    color: white !important;
}
</style>