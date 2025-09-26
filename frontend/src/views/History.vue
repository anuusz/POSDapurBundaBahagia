<template>
  <v-app>
    <SideBar />
    <v-main>
      <v-container>
        <h2>History Print Bills</h2>
        <v-data-table :headers="headers" :items="history" class="elevation-1 mt-4">
          <template #item="{ item, headers }">
            <tr>
              <td>{{ item.date }}</td>
              <td>{{ item.payment }}</td>
              <td>
                <ul style="padding-left:16px;">
                  <li v-for="(bill, idx) in item.bills" :key="idx">
                    {{ bill.name }} x{{ bill.qty }} - Rp{{ bill.price }}
                  </li>
                </ul>
              </td>
              <td>{{ item.total }}</td>
            </tr>
          </template>
        </v-data-table>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import SideBar from '../components/SideBar.vue';
export default {
  name: 'History',
  components: { SideBar },
  data() {
    return {
      headers: [
        { text: 'Tanggal', value: 'date' },
        { text: 'Payment', value: 'payment' },
        { text: 'Bills', value: 'bills' },
        { text: 'Total', value: 'total' }
      ],
      history: []
    }
  },
  async mounted() {
    const res = await fetch('http://localhost:3000/history');
    this.history = await res.json();
  }
}
</script>
