<template>
  <div class="products-container">
    <div class="header">
      <h2>Products List</h2>
      <button class="btn-create" @click="createProduct">Create Product</button>
    </div>

    <table class="products-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Description</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="product in products" :key="product.id">
          <td>{{ product.id }}</td>
          <td>{{ product.name }}</td>
          <td>{{ product.description }}</td>
          <td>{{ product.price }}</td>
          <td>{{ product.stock }}</td>

          <td>
            <button class="btn-edit" @click="editProduct(product.id)">Edit</button>
            <button class="btn-delete" @click="deleteProduct(product.id)">Delete</button>

            <!-- زر Cart -->
            <button 
              class="btn-cart" 
              @click="toggleCart(product)"
            >
              {{ isInCart(product.id) ? "Remove from Cart" : "Add to Cart" }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "ProductsList",
  data() {
    return {
      products: [],
      cart: [] // الكارت الحالي للمستخدم
    };
  },
  async mounted() {
    await this.fetchProducts();
    await this.fetchCart();
  },
  methods: {
    async fetchProducts() {
      const res = await api.get("/products");
      this.products = res.data;
    },

    async fetchCart() {
      const res = await api.get("/cart");
      this.cart = res.data; // array of cart items
    },

    isInCart(productId) {
      return this.cart.some(item => item.product_id === productId);
    },

    async toggleCart(product) {
      if (this.isInCart(product.id)) {
        // remove from cart
        const cartItem = this.cart.find(item => item.product_id === product.id);
        await api.delete(`/cart/${cartItem.id}`);
      } else {
        // add to cart
        await api.post("/cart", { product_id: product.id, quantity: 1 });
      }
      // تحديث الكارت بعد أي تغيير
      await this.fetchCart();
    },

    editProduct(id) {
      this.$router.push({ name: "EditProduct", params: { id } });
    },

    async deleteProduct(id) {
      if (confirm("Are you sure you want to delete this product?")) {
        await api.delete(`/products/${id}`);
        this.fetchProducts();
      }
    },

    createProduct() {
      this.$router.push({ name: "products.create" });
    }
  }
};
</script>

<style scoped>
.products-container {
  margin-left: 240px;
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-create {
  padding: 0.6rem 1.2rem;
  background: #4caf50;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-create:hover {
  background: #43a047;
}

.products-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1.5rem;
}

.products-table th,
.products-table td {
  padding: 10px;
  border: 1px solid #ddd;
  text-align: left;
}

.products-table th {
  background: #f4f4f4;
}

.btn-edit {
  background: #2196f3;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 5px;
}

.btn-delete {
  background: #f44336;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 5px;
}

.btn-cart {
  background: #ff9800;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-cart:hover {
  background: #fb8c00;
}
</style>
