<template>
  <div class="order-details">
    <!-- Loader أثناء التحميل -->
    <p v-if="loading">Loading order details...</p>

    <!-- عرض الأوردر لما البيانات موجودة -->
    <div v-else-if="order">
      <h2>Order #{{ order.id }}</h2>

      <p><strong>User:</strong> {{ order.user?.name || 'N/A' }}</p>
      <p><strong>Address:</strong> {{ order.address }}</p>
      <p><strong>Phone:</strong> {{ order.phone }}</p>
      <p><strong>Total:</strong> {{ order.total }}</p>

      <h3>Items</h3>
      <table class="items-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in order.items || []" :key="item.id">
            <td>{{ item.product?.name || 'N/A' }}</td>
            <td>{{ item.quantity }}</td>
            <td>{{ item.price }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- رسالة لو مفيش أوردر -->
    <p v-else>Order not found.</p>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "OrderDetails",
  data() {
    return {
      order: null,
      loading: true
    };
  },
  async mounted() {
    const id = this.$route.params.id;
    await this.fetchOrder(id);
  },
  methods: {
    async fetchOrder(id) {
      this.loading = true;
      try {
        const res = await api.get(`/orders/${id}`);
        this.order = res.data;
      } catch (error) {
        console.error("Failed to fetch order:", error);
        this.order = null;
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style scoped>
.order-details {
  margin-left: 240px;
  padding: 2rem;
}

.items-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.items-table th,
.items-table td {
  padding: 10px;
  border: 1px solid #ddd;
  text-align: left;
}

.items-table th {
  background: #f4f4f4;
}
</style>
