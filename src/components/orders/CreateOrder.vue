<template>
  <div class="create-order-container">
    <h2>Create Order</h2>

    <p v-if="cartItems.length === 0">Your cart is empty.</p>

    <table v-else class="cart-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Product</th>
          <th>Quantity</th>
          <!-- <th>Price</th> -->
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cartItems" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.product?.name || 'N/A' }}</td>
          <td>{{ item.quantity }}</td>
          <!-- <td>{{ item.price }}</td> -->
        </tr>
      </tbody>
    </table>

    <form @submit.prevent="submitOrder">
      <div>
        <label>Address:</label>
        <input type="text" v-model="address" required />
      </div>
      <div>
        <label>Phone:</label>
        <input type="text" v-model="phone" required />
      </div>
      <button type="submit">Submit Order</button>
    </form>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "CreateOrder",
  data() {
    return {
      cartItems: [],
      address: "",
      phone: ""
    };
  },
  async mounted() {
    await this.fetchCart();
  },
  methods: {
    async fetchCart() {
      try {
        const res = await api.get("/cart");
        this.cartItems = res.data;
      } catch (error) {
        console.error("Failed to fetch cart:", error);
        this.cartItems = [];
      }
    },
    async submitOrder() {
      if (!this.address || !this.phone) return alert("Address and Phone are required");

      try {
        const res = await api.post("/orders", {
          address: this.address,
          phone: this.phone
        });
        alert(`Order #${res.data.order_number} created successfully!`);
        this.$router.push({ name: "OrderDetails", params: { id: res.data.order_number } });
      } catch (error) {
        console.error("Failed to create order:", error);
        alert(error.response?.data?.error || "Failed to create order");
      }
    }
  }
};
</script>

<style scoped>
.create-order-container {
  margin-left: 240px;
  padding: 2rem;
}

.cart-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.cart-table th,
.cart-table td {
  padding: 10px;
  border: 1px solid #ddd;
  text-align: left;
}

.cart-table th {
  background: #f4f4f4;
}

form {
  margin-top: 1rem;
}

form div {
  margin-bottom: 10px;
}

input {
  padding: 6px 10px;
  width: 300px;
}

button {
  padding: 10px 20px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #43a047;
}
</style>
