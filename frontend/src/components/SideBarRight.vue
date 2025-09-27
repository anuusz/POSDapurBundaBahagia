<template>
    <v-navigation-drawer app color="white" right width="290" style="z-index: 3000;">
        <!-- User Info -->
        <!-- <v-list subheader two-line class="mt-1">
            <v-list-item>
                <v-list-item-avatar rounded>
                    <v-img src="https://cdn.vuetifyjs.com/images/lists/2.jpg"></v-img>
                </v-list-item-avatar>
                <v-list-item-content>
                    <v-list-item-subtitle>I'm a Cashier</v-list-item-subtitle>
                    <v-list-item-title>Jelly Grande</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                    <v-badge bordered overlap color="red" dot>
                        <v-icon>far fa-bell</v-icon>
                    </v-badge>
                </v-list-item-action>
            </v-list-item>
        </v-list> -->

        <!-- Bills List -->
        <strong class="ml-3 mt-10 d-block">Bills</strong>
        <v-list subheader two-line class="mt-1">
            <v-list-item v-for="(bill, idx) in bills" :key="idx">
                <v-list-item-avatar rounded color="grey lighten-4">
                    <v-img :src="bill.img"></v-img>
                </v-list-item-avatar>
                <v-list-item-content>
                    <v-list-item-title class="subtitle-2">{{ bill.name }}</v-list-item-title>
                    <v-list-item-subtitle>
                        X{{ bill.qty }}
                        <span v-if="bill.level">| Level: {{ bill.level }}</span>
                        <span v-if="bill.note">| Note: {{ bill.note }}</span>
                    </v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action class="caption">{{ rupiah(bill.price) }}</v-list-item-action>
            </v-list-item>
        </v-list>

        <!-- Subtotal, Tax, Total -->
        <v-toolbar color="rgba(0,0,0,0)" flat>
            <strong>Subtotal</strong><v-spacer></v-spacer><strong>{{ rupiah(subtotal) }}</strong>
        </v-toolbar>
        <v-toolbar color="rgba(0,0,0,0)" flat class="mt-n6">
            <span>Tax(10%)</span><v-spacer></v-spacer><span>{{ rupiah(tax) }}</span>
        </v-toolbar>
        <v-divider class="mx-4"></v-divider>
        <v-toolbar color="rgba(0,0,0,0)" flat>
            <strong>Total</strong><v-spacer></v-spacer><strong>{{ rupiah(total) }}</strong>
        </v-toolbar>

        <!-- Payment Method -->
        <strong class="ml-5">Payment Method</strong>
        <v-item-group mandatory class="mt-n1">
            <v-container>
                <v-row justify="center">
                    <v-col cols="12" md="4" v-for="(method, i) in paymentMethods" :key="i">
                        <v-item v-slot="{active, toggle}">
                            <v-card color="#F6EFEF" :class="active ? 'borderme' : ''" class="d-flex align-center rounded-lg"
                                dark height="70" @click="toggle" flat>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-list-item three-line class="text-center mt-1">
                                            <v-list-item-content>
                                                <div>
                                                    <v-icon :color="active ? '#704232' : 'black'">{{ method.icon }}</v-icon>
                                                </div>
                                                <v-list-item-subtitle
                                                    :class="active ? 'brown--text' : 'black--text'" class="mt-n2 caption">{{ method.label }}</v-list-item-subtitle>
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

        <!-- Print Button -->
                <div class="mx-3 mt-2">
                    <v-btn color="#704232" block dark class="widthoutupercase" @click="handlePrint">Print Bills</v-btn>
                </div>
                <!-- Struk print area (hanya untuk print) -->
                <div id="print-area" style="display:none">
                    <div style="font-family:monospace;max-width:320px;padding:16px;">
                        <h3 style="text-align:center;">Struk Belanja</h3>
                        <div style="font-size:12px;">Tanggal: {{ new Date().toLocaleString() }}</div>
                        <table style="width:100%;font-size:12px;margin-top:8px;">
                            <thead><tr><th>Menu</th><th>Qty</th><th>Harga</th><th>Sub</th></tr></thead>
                            <tbody>
                                <tr v-for="(bill, idx) in bills" :key="idx">
                                    <td>{{ bill.name }}<span v-if="bill.level"> (Lv.{{ bill.level }})</span></td>
                                    <td>{{ bill.qty }}</td>
                                    <td>{{ bill.price }}</td>
                                    <td>{{ (parseFloat(bill.price)*bill.qty).toFixed(2) }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <div style="margin-top:8px;">Subtotal: Rp{{ subtotal.toFixed(2) }}</div>
                        <div>Tax (10%): Rp{{ tax.toFixed(2) }}</div>
                        <div><b>Total: Rp{{ total.toFixed(2) }}</b></div>
                    </div>
                </div>
    </v-navigation-drawer>
</template>

<script>
export default {
    data() {
        return {
            bills: [],
            paymentMethods: [
                { icon: 'fas fa-money-bill-wave', label: 'Cash' },
                { icon: 'fas fa-credit-card', label: 'Debit Card' },
                { icon: 'fas fa-qrcode', label: 'E-Wallet' }
            ],
            selectedPayment: 0
        }
    },
    mounted() {
        this.$root.$on('add-bill', this.addBill);
    },
    beforeDestroy() {
        this.$root.$off('add-bill', this.addBill);
    },
    methods: {
        rupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR'
  }).format(number);
},
        addBill(bill) {
            const idx = this.bills.findIndex(b => b.name === bill.name && b.level === bill.level && b.note === bill.note);
            if (idx !== -1) {
                this.bills[idx].qty += bill.qty || 1;
            } else {
                this.bills.push({ ...bill });
            }
        },
        handlePrint() {
            if (this.selectedPayment !== 0) {
                alert('Print hanya untuk pembayaran Cash!');
                return;
            }
            // Save transaction to history before printing
            const payload = {
                bills: this.bills,
                payment: this.paymentMethods[this.selectedPayment].label,
                total: this.total
            };
            fetch('http://localhost:3000/history', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            .then(response => {
                if (!response.ok) throw new Error('Gagal menyimpan history');
                // Tampilkan print area, lalu panggil window.print(), lalu sembunyikan lagi
                const printArea = document.getElementById('print-area');
                if (printArea) {
                    printArea.style.display = 'block';
                    window.print();
                    setTimeout(() => { printArea.style.display = 'none'; }, 500);
                }
                // Kosongkan bills setelah print
                this.bills = [];
            })
            .catch(err => {
                alert('Gagal menyimpan history: ' + err.message);
            });
        }
    },
    computed: {
        subtotal() {
            return this.bills.reduce((sum, bill) => sum + (parseFloat(bill.price) * bill.qty), 0);
        },
        tax() {
            return this.subtotal * 0.10;
        },
        total() {
            return this.subtotal + this.tax;
        }
    }
}
</script>

<style>
.v-card.borderme {
    border: 2px solid #704232 !important;
}
.col-12 {
    padding: 5px !important;
}
.v-btn.widthoutupercase {
    text-transform: none !important;
}
@media print {
    body * { visibility: hidden !important; }
    #print-area, #print-area * { visibility: visible !important; }
    #print-area { position: absolute; left: 0; top: 0; width: 100vw; background: #fff; z-index: 9999; }
}
</style>