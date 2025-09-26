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
        img: ''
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
      }
    }
  },
  mounted() {
    this.fetchMenu();
  },
  methods: {
    async fetchMenu() {
      try {
        const res = await fetch('http://localhost:3000/menu');
        const data = await res.json();
        this.menu.mainCourse = (data.MainCourse || []).map(item => ({
          id: item.id,
          name: item.nama,
          desc: item.desc,
          price: item.harga,
          img: item.path_gambar ? `http://localhost:3000/${item.path_gambar.replace('\\','/')}` : '',
          available: item.available !== false
        }));
        this.menu.appetizer = (data.Appetizer || []).map(item => ({
          id: item.id,
          name: item.nama,
          desc: item.desc,
          price: item.harga,
          img: item.path_gambar ? `http://localhost:3000/${item.path_gambar.replace('\\','/')}` : '',
          available: item.available !== false
        }));
        this.menu.drink = (data.Drink || []).map(item => ({
          id: item.id,
          name: item.nama,
          desc: item.desc,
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
        alert('Please fill all fields')
        return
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
        alert('Menu added successfully!');
        this.newMenu = { name: '', desc: '', price: '', img: '' };
        this.showAddDialog = false;
        await this.fetchMenu();
      } catch (err) {
        alert('Failed to add menu!');
      }
    }
  }
}
</script>

<template>
  <v-app :style="{ background: '#F6EFEF' }">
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
          <v-card flat class="rounded-lg mx-5 pa-5" style="background:#fff7f0;">
            <v-row justify="end" class="mb-4">
              <v-btn color="#704232" dark @click="showAddDialog = true">
                <v-icon left>mdi-plus</v-icon> Add
              </v-btn>
            </v-row>
            <div v-if="selectedCategory === 0">
              <h3 class="mb-4">Main Course</h3>
              <v-list>
                <v-list-item v-for="item in menu.mainCourse" :key="item.name">
                  <v-list-item-avatar>
                    <v-img :src="item.img"></v-img>
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title>{{ item.name }}</v-list-item-title>
                    <v-list-item-subtitle>{{ item.desc }}</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <span class="font-weight-bold">{{ item.price }}</span>
                  </v-list-item-action>
                  <v-list-item-action>
                    <v-switch
                      v-model="item.available"
                      :label="item.available ? 'Tersedia' : 'Tidak Tersedia'"
                      @change="toggleAvailability(item)"
                      color="#704232"
                    ></v-switch>
                  </v-list-item-action>
                </v-list-item>
              </v-list>
            </div>
            <div v-else-if="selectedCategory === 1">
              <h3 class="mb-4">Appetizer</h3>
              <v-list>
                <v-list-item v-for="item in menu.appetizer" :key="item.name">
                  <v-list-item-avatar>
                    <v-img :src="item.img"></v-img>
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title>{{ item.name }}</v-list-item-title>
                    <v-list-item-subtitle>{{ item.desc }}</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <span class="font-weight-bold">{{ item.price }}</span>
                  </v-list-item-action>
                  <v-list-item-action>
                    <v-switch
                      v-model="item.available"
                      :label="item.available ? 'Tersedia' : 'Tidak Tersedia'"
                      @change="toggleAvailability(item)"
                      color="#704232"
                    ></v-switch>
                  </v-list-item-action>
                </v-list-item>
              </v-list>
            </div>

            <div v-else>
              <h3 class="mb-4">Drink</h3>
              <v-list>
                <v-list-item v-for="item in menu.drink" :key="item.name">
                  <v-list-item-avatar>
                    <v-img :src="item.img"></v-img>
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title>{{ item.name }}</v-list-item-title>
                    <v-list-item-subtitle>{{ item.desc }}</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <span class="font-weight-bold">{{ item.price }}</span>
                  </v-list-item-action>
                  <v-list-item-action>
                    <v-switch
                      v-model="item.available"
                      :label="item.available ? 'Tersedia' : 'Tidak Tersedia'"
                      @change="toggleAvailability(item)"
                      color="#704232"
                    ></v-switch>
                  </v-list-item-action>
                </v-list-item>
              </v-list>
            </div>
          </v-card>
        </v-col>
      </v-row>
      <v-dialog v-model="showAddDialog" max-width="500">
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