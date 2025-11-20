<template>
  <div class="orders-container">
    <h2>Orders List</h2>

    <!-- Loader -->
    <p v-if="loading">Loading orders...</p>

    <!-- Table لما البيانات موجودة -->
    <table v-else class="orders-table">
      <thead>
        <tr>
          <th>#</th>
          <th>User</th>
          <th>Total</th>
          <th>Address</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="order in orders" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.user?.name || 'N/A' }}</td>
          <td>{{ order.total }}</td>
          <td>{{ order.address }}</td>
          <td>{{ order.phone }}</td>
          <td>
            <button class="btn-view" @click="viewOrder(order.id)">View</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- رسالة لو مفيش أوردرات -->
    <p v-if="!loading && orders.length === 0">No orders found.</p>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "OrdersList",
  data() {
    return {
      orders: [],
      loading: true
    };
  },
  async mounted() {
    await this.fetchOrders();
  },
  methods: {
    async fetchOrders() {
      this.loading = true;
      try {
        const res = await api.get("/orders");
        this.orders = res.data; // Array من الأوردرات
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        this.orders = [];
      } finally {
        this.loading = false;
      }
    },

    viewOrder(id) {
      this.$router.push({ name: "OrderDetails", params: { id } });
    }
  }
};
</script>

<style scoped>
.orders-container {
  margin-left: 240px;
  padding: 2rem;
}

.orders-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1.5rem;
}

.orders-table th,
.orders-table td {
  padding: 10px;
  border: 1px solid #ddd;
  text-align: left;
}

.orders-table th {
  background: #f4f4f4;
}

.btn-view {
  background: #2196f3;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-view:hover {
  background: #1976d2;
}
</style>
