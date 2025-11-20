<template>
  <div class="cart-container">
    <h2>My Cart</h2>

    <!-- رسالة لو الكارت فاضي -->
    <p v-if="cartItems.length === 0">Your cart is empty.</p>

    <table v-else class="cart-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Product</th>
          <th>Quantity</th>
          <!-- <th>Price</th> -->
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cartItems" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.product?.name || 'N/A' }}</td>
          <td>{{ item.quantity }}</td>
          <!-- <td>{{ item.price }}</td> -->
          <td>
            <button class="btn-delete" @click="removeFromCart(item.id)">Remove</button>
          </td>
        </tr>
      </tbody>
    </table>

    <button v-if="cartItems.length > 0" class="btn-create-order" @click="$router.push({ name: 'CreateOrder' })">
  Create Order
</button>

  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "UserCartComponent", 
  data() {
    return {
      cartItems: [],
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

    async removeFromCart(id) {
      if (confirm("Are you sure you want to remove this item?")) {
        await api.delete(`/cart/${id}`);
        this.fetchCart();
      }
    },

    async createOrder() {
  try {
    const res = await api.post("/orders/create-from-cart"); 
    alert(`Order #${res.data.order_id} created successfully!`);
    this.fetchCart(); 
    this.$router.push({ name: 'OrderDetails', params: { id: res.data.order_id } });
  } catch (error) {
    console.error("Failed to create order:", error);
    alert("Failed to create order.");
  }
}

  }
};
</script>

<style scoped>
.cart-container {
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

.btn-delete {
  background: #f44336;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-delete:hover {
  background: #d32f2f;
}

.btn-create-order {
  margin-top: 1rem;
  padding: 10px 20px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-create-order:hover {
  background: #43a047;
}
</style>
