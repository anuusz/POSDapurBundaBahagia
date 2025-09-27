
<template>
  <v-app>
    <SideBar />
    <SideBarRight />
    <v-main>
      <v-container>
        <v-toolbar color="rgba(0,0,0,0)" flat>
          <v-toolbar-title class="mt-n3">Kategori</v-toolbar-title>
          <v-spacer></v-spacer>
          <!-- <v-text-field
            v-model="search"
            label="Cari menu..."
            class="mt-5"
            color="brown"
          /> -->
        </v-toolbar>
        <v-item-group v-model="selectedCategory" mandatory class="mt-n1">
          <v-container>
            <v-row justify="center" class="space">
              <v-col cols="12" md="3" v-for="(cat, idx) in categories" :key="cat.name">
                <v-item v-slot="{ active, toggle }">
                  <v-card
                    :color="active ? '#F6EFEF' : 'white'"
                    :class="active ? 'borderme' : 'borderout'"
                    class="d-flex align-center rounded-lg mx-2"
                    dark
                    height="140"
                    @click="toggle"
                    flat
                    style="cursor:pointer;"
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
        <!-- Card Menu -->
        <v-row>
          <v-col
            v-for="item in filteredMenu"
            :key="item.name"
            cols="12"
            sm="4"
            md="3"
          >
            <v-card class="rounded-lg mx-2 my-2 d-flex flex-column align-center" @click="openMenuModal(item)" style="width:220px;">
              <v-img :src="item.img" height="200" width="200" contain class="mt-3"></v-img>
              <v-card-title class="text-h6 text-center">{{ item.name }}</v-card-title>
              <v-card-subtitle class="text-center">{{ item.desc }}</v-card-subtitle>
              <v-card-text class="text-center font-weight-bold">{{ rupiah(item.price) }}</v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <!-- Modal Form -->
        <v-dialog v-model="showMenuDialog" max-width="500">
          <v-card>
            <v-card-title class="headline brown--text">Detail Menu</v-card-title>
            <v-card-text>
              <v-form>
                <div v-if="selectedCategory === 0">
                  <v-select v-model="modalForm.level" :items="[1,2,3,4,5]" label="Level (1-5)"></v-select>
                  <v-text-field v-model="modalForm.qty" label="Jumlah" type="number" min="1"></v-text-field>
                  <v-text-field v-model="modalForm.note" label="Note"></v-text-field>
                </div>
                <div v-else-if="selectedCategory === 1">
                  <v-select v-model="modalForm.level" :items="[1,2,3,4,5]" label="Level (1-5)"></v-select>
                  <v-text-field v-model="modalForm.qty" label="Jumlah" type="number" min="1"></v-text-field>
                  <v-text-field v-model="modalForm.note" label="Note"></v-text-field>
                </div>
                <div v-else>
                  <v-text-field v-model="modalForm.qty" label="Jumlah" type="number" min="1"></v-text-field>
                  <v-select v-model="modalForm.mood" :items="['Hot', 'Ice']" label="Mood"></v-select>
                  <v-select v-model="modalForm.sugar" :items="['No', 'Less', 'Normal', 'Sweet']" label="Sugar"></v-select>
                  <v-select v-model="modalForm.ice" :items="['No', 'Less', 'Normal', 'Much']" label="Ice"></v-select>
                  <v-select v-model="modalForm.size" :items="['Small', 'Medium', 'Large']" label="Size"></v-select>
                </div>
              </v-form>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn text @click="showMenuDialog = false">Close</v-btn>
              <v-btn color="#704232" dark @click="submitMenuForm">Add</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import SideBar from '../components/SideBar'
import SideBarRight from '../components/SideBarRight'

export default {
  name: 'Home',
  components: { SideBar, SideBarRight },
  methods: {
    rupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR'
  }).format(number);
},
    openMenuModal(item) {
      this.selectedMenu = item;
      this.resetModalForm();
      this.showMenuDialog = true;
    },
    resetModalForm() {
      this.modalForm = {
        level: '',
        note: '',
        qty: 1,
        mood: '',
        sugar: '',
        ice: '',
        size: ''
      };
    },
    submitMenuForm() {
      this.showMenuDialog = false;
      // Kirim event ke event bus agar SideBarRight bisa menangkap dan menambah ke bills
      const bill = {
        name: this.selectedMenu.name,
        desc: this.selectedMenu.desc,
        price: this.selectedMenu.price,
        img: this.selectedMenu.img,
        level: this.modalForm.level,
        note: this.modalForm.note,
        qty: parseInt(this.modalForm.qty) || 1
      };
      this.$root.$emit('add-bill', bill);
    },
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
    }
  },
  data() {
    return {
      search: '',
      selectedCategory: 0,
      showMenuDialog: false,
      selectedMenu: null,
      modalForm: {
        level: '',
        note: '',
        qty: 1,
        mood: '',
        sugar: '',
        ice: '',
        size: ''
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
  computed: {
    filteredMenu() {
      const cat = ['mainCourse', 'appetizer', 'drink'][this.selectedCategory]
      return this.menu[cat]
        .filter(item => item.available !== false)
        .filter(item => item.name.toLowerCase().includes(this.search.toLowerCase()));
    }
  }
}
</script>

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