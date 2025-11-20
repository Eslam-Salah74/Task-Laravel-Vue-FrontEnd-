<template>
  <div class="edit-container">
    <h2>Edit Product</h2>

    <form @submit.prevent="updateProduct" v-if="product">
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

      <button type="submit" class="btn">Update Product</button>
    </form>

    <p v-else>Loading...</p>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "EditProduct",
  data() {
    return {
      product: null
    };
  },
  async mounted() {
    const id = this.$route.params.id;
    await this.fetchProduct(id);
  },
  methods: {
    async fetchProduct(id) {
      const res = await api.get(`/products/${id}`);
      this.product = res.data;
    },

    async updateProduct() {
      try {
        await api.put(`/products/${this.product.id}`, this.product);
        alert("Product updated successfully!");
        this.$router.push("/products");
      } catch (error) {
        console.error(error);
        alert("Error updating product");
      }
    }
  }
};
</script>

<style scoped>
.edit-container {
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
  background: #2196f3;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn:hover {
  background: #1976d2;
}
</style>
