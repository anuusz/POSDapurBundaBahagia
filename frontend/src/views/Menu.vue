</template>

<script>
import SideBar from '../components/SideBar'

export default {
  name: 'Menu',
  components: { SideBar },
  data() {
    return {
      selectedCategory: 0,
      showAddDialog: false,
      newMenu: {
        name: '',
        desc: '',
        price: '',
        img: null
      },
      categories: [
        { name: 'Main Course', img: 'c1.png' },
        { name: 'Appetizer', img: 'c2.png' },
        { name: 'Drink', img: 'c3.png' }
      ],
      menu: {
        mainCourse: [],
        appetizer: [],
        drink: []
      },
      menuKey: {
        'Main Course': 'mainCourse',
        'Appetizer': 'appetizer',
        'Drink': 'drink'
      },
  snackbar: false,
  snackbarText: '',
  showNotifDialog: false,
  notifDialogText: '',
  notifSuccess: false
    }
  },
  mounted() {
    this.fetchMenu();
  },
  methods: {
    rupiah(number) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
      }).format(number);
    },
    async fetchMenu() {
      try {
        const res = await fetch('http://localhost:3000/menu');
        const data = await res.json();
        this.menu.mainCourse = (data.MainCourse || []).map(item => ({
          id: item.id,
          name: item.nama,
          desc: item.deskripsi,
          price: item.harga,
          img: item.path_gambar ? `http://localhost:3000/${item.path_gambar.replace('\\','/')}` : '',
          available: item.available !== false
        }));
        this.menu.appetizer = (data.Appetizer || []).map(item => ({
          id: item.id,
          name: item.nama,
          desc: item.deskripsi,
          price: item.harga,
          img: item.path_gambar ? `http://localhost:3000/${item.path_gambar.replace('\\','/')}` : '',
          available: item.available !== false
        }));
        this.menu.drink = (data.Drink || []).map(item => ({
          id: item.id,
          name: item.nama,
          desc: item.deskripsi,
          price: item.harga,
          img: item.path_gambar ? `http://localhost:3000/${item.path_gambar.replace('\\','/')}` : '',
          available: item.available !== false
        }));
      } catch (err) {
        // fallback jika gagal fetch
      }
    },

    async toggleAvailability(item) {
      try {
        await fetch(`http://localhost:3000/menu/${item.id}/availability`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ available: item.available })
        });
      } catch (err) {
        alert('Gagal update ketersediaan menu!');
        item.available = !item.available; // rollback UI jika gagal
      }
    },
    async addMenu() {
      if (!this.newMenu.name || !this.newMenu.desc || !this.newMenu.price || !this.newMenu.img) {
        this.notifDialogText = 'Please fill all fields';
        this.notifSuccess = false;
        this.showNotifDialog = true;
        return;
      }

      const formData = new FormData();
      formData.append('nama', this.newMenu.name);
      formData.append('harga', this.newMenu.price);
      formData.append('kategori', this.categories[this.selectedCategory].name);
      formData.append('desc', this.newMenu.desc);
      formData.append('gambar', this.newMenu.img);

      try {
        await fetch('http://localhost:3000/menu', {
          method: 'POST',
          body: formData
        });
        this.notifDialogText = 'Menu added successfully!';
        this.notifSuccess = true;
        this.showNotifDialog = true;
        this.newMenu = { name: '', desc: '', price: '', img: null };
        this.showAddDialog = false;
        await this.fetchMenu();
      } catch (err) {
        this.notifDialogText = 'Failed to add menu!';
        this.notifSuccess = false;
        this.showNotifDialog = true;
      }
    }
  }
}
</script>

<template>
  <v-app :style="{ background: '#FFFFFF' }">
    <SideBar />
    <v-container>
      <v-toolbar color="rgba(0,0,0,0)" flat>
        <v-toolbar-title class="mt-n3">Menu Category</v-toolbar-title>
      </v-toolbar>
      <v-item-group v-model="selectedCategory" mandatory class="mt-n1">
        <v-container>
          <v-row justify="center" class="space">
            <v-col cols="12" md="3" v-for="cat in categories" :key="cat.name">
              <v-item v-slot="{ active, toggle }">
                <v-card
                  :color="active ? '#F6EFEF' : 'white'"
                  :class="active ? 'borderme' : 'borderout'"
                  class="d-flex align-center rounded-lg mx-2"
                  dark
                  height="140"
                  @click="toggle"
                  flat
                >
                  <v-row>
                    <v-col cols="12">
                      <v-list-item three-line class="text-center">
                        <v-list-item-content>
                          <div align="center">
                            <v-img :src="cat.img" max-height="90" max-width="90" contain></v-img>
                          </div>
                          <v-list-item-subtitle :class="active ? 'brown--text' : 'black--text'" class="caption mt-3">{{ cat.name }}</v-list-item-subtitle>
                        </v-list-item-content>
                      </v-list-item>
                    </v-col>
                  </v-row>
                </v-card>
              </v-item>
            </v-col>
          </v-row>
        </v-container>
      </v-item-group>
      <v-divider class="my-6"></v-divider>
      <v-row>
        <v-col cols="12">
          <v-card flat class="rounded-lg mx-5 pa-5" style="background:#FFFFFF;">
            <v-row justify="end" class="mb-4">
              <v-btn color="#704232" dark @click="showAddDialog = true">
                <v-icon left>mdi-plus</v-icon> Add
              </v-btn>
            </v-row>
            <div>
              <h3 class="mb-4">{{ categories[selectedCategory].name }}</h3>
              <v-simple-table dense>
                <thead>
                  <tr>
                    <th>Gambar</th>
                    <th>Nama Menu</th>
                    <th>Deskripsi</th>
                    <th>Harga</th>
                    <th>Ketersediaan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in menu[menuKey[categories[selectedCategory].name]]" :key="item.id">
                    <td><v-img :src="item.img" max-width="60" max-height="60" contain></v-img></td>
                    <td>{{ item.name }}</td>
                    <td>{{ item.desc }}</td>
                    <td>{{ rupiah(item.price) }}</td>
                    <td>
                      <v-switch
                        v-model="item.available"
                        :label="item.available ? 'Tersedia' : 'Tidak Tersedia'"
                        @change="toggleAvailability(item)"
                        color="#704232"
                        hide-details
                      ></v-switch>
                    </td>
                  </tr>
                </tbody>
              </v-simple-table>
            </div>
          </v-card>
        </v-col>
      </v-row>
  <v-dialog v-model="showAddDialog" max-width="500">
      <v-dialog v-model="showNotifDialog" max-width="350">
        <v-card class="pa-5" :style="notifSuccess ? 'text-align:center;' : ''">
          <template v-if="notifSuccess">
            <v-icon color="green" size="64" class="mb-2">mdi-check-circle</v-icon>
            <div class="text-h6 font-weight-bold mb-2">{{ notifDialogText }}</div>
            <v-btn color="green" dark @click="showNotifDialog = false">OK</v-btn>
          </template>
          <template v-else>
            <v-card-title class="headline">Notifikasi</v-card-title>
            <v-card-text>{{ notifDialogText }}</v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="#704232" text @click="showNotifDialog = false">OK</v-btn>
            </v-card-actions>
          </template>
        </v-card>
      </v-dialog>
        <v-card>
          <v-card-title class="headline brown--text">Add Menu</v-card-title>
          <v-card-text>
            <v-form ref="addForm">
              <v-text-field v-model="newMenu.name" label="Menu Name" required></v-text-field>
              <v-text-field v-model="newMenu.desc" label="Description" required></v-text-field>
              <v-text-field v-model="newMenu.price" label="Price" required></v-text-field>
              <v-file-input
                v-model="newMenu.img"
                label="Image"
                accept="image/*"
                prepend-icon="mdi-camera"
                outlined
                dense
                required
              ></v-file-input>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text @click="showAddDialog = false">Cancel</v-btn>
            <v-btn color="#704232" dark @click="addMenu">Add</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </v-app>
</template>



<style>
.v-card.borderme {
  border: 2px solid #704232 !important;
}
.v-card.borderout {
  border: 1px solid #BCAAA4 !important;
}
.space {
  margin-bottom: 20px;
}
</style>