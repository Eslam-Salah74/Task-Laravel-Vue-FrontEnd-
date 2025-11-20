<template>
  <div class="create-container">
    <h2>Create Product</h2>

    <form @submit.prevent="createProduct">
      <div class="form-group">
        <label>Name</label>
        <input type="text" v-model="product.name" required />
      </div>

      <div class="form-group">
        <label>Description</label>
        <textarea v-model="product.description"></textarea>
      </div>

      <div class="form-group">
        <label>Price</label>
        <input type="number" step="0.01" v-model="product.price" required />
      </div>

      <div class="form-group">
        <label>Stock</label>
        <input type="number" v-model="product.stock" required />
      </div>

      <button type="submit" class="btn">Create Product</button>
    </form>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "CreateProduct",
  data() {
    return {
      product: {
        name: "",
        description: "",
        price: 0,
        stock: 0,
      }
    };
  },
  methods: {
    async createProduct() {
      try {
        await api.post("/products", this.product);
        alert("Product created successfully!");
        this.$router.push("/products");
      } catch (error) {
        console.error(error);
        alert("Error creating product");
      }
    }
  }
};
</script>

<style scoped>
.create-container {
  margin-left: 240px;
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.2rem;
  display: flex;
  flex-direction: column;
}

input,
textarea {
  padding: 0.6rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.btn {
  padding: 0.7rem 1.2rem;
  background: #4caf50;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn:hover {
  background: #43a047;
}
</style>
