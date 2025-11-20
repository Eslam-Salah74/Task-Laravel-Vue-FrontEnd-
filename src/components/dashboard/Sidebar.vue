<template>
  <div class="sidebar">
    <h2>Dashboard</h2>
    <ul>
      <!-- Home -->
      <li>
        <router-link to="/dashboard">Home</router-link>
      </li>

      <!-- Products Pages -->
      <li>
        <router-link to="/products">All Products</router-link>
      </li>

      <li>
        <router-link to="/products/create">Create Product</router-link>
      </li>

      <!-- Orders -->
      <li>
        <router-link to="/orders">All Orders</router-link>
      </li>
      <!-- cart -->
      <li>
        <router-link to="/cart">User Cart</router-link>
      </li>

      <!-- Logout -->
      <li>
        <button @click="logout">Logout</button>
      </li>
    </ul>
  </div>
</template>


<script>
export default {
  name: "DashboardSidebar", // multi-word to satisfy ESLint
  emits: ["logout", "show-create"], // events for parent
  methods: {
    logout() {
      this.$emit("logout"); // triggers logout in parent
    },
    showCreateProduct() {
      this.$emit("show-create"); // triggers create product modal in parent
    }
  }
};
</script>

<style scoped>
.sidebar {
  width: 220px;
  background: #f5f5f5;
  padding: 1rem;
  height: 100vh;
  position: fixed;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  margin: 1rem 0;
}

.sidebar a,
.sidebar button {
  text-decoration: none;
  color: #333;
  font-size: 1rem;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
}
</style>
