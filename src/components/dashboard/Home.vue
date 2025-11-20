<template>
  <div class="dashboard">
   

    <!-- Main Content -->
    <div class="main-content">
      <h1 class="page-title">Dashboard</h1>

      <!-- Stats Cards -->
      <div class="stats">
        <div class="card">
          <h3>Total Products</h3>
          <p>{{ totalProducts }}</p>
        </div>

        <div class="card">
          <h3>Total Orders</h3>
          <p>{{ totalOrders }}</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "DashboardHome",
  data() {
    return {
      totalProducts: 0,
      totalOrders: 0,
      showCreate: false,
      newProduct: { name: "", price: 0, stock: 0 }
    };
  },
  async mounted() {
    await this.fetchStats();
  },
  methods: {
    async fetchStats() {
      const productsRes = await api.get("/products");
      this.totalProducts = productsRes.data.length;

      const ordersRes = await api.get("/orders");
      this.totalOrders = ordersRes.data.length;
    },
    logout() {
      localStorage.removeItem("token");
      this.$router.push("/");
    },
    openCreateProduct() {
      this.showCreate = true;
    },
    async createProduct() {
      if (!this.newProduct.name || this.newProduct.price <= 0) {
        alert("Please enter valid product details.");
        return;
      }
      await api.post("/products", this.newProduct);
      this.newProduct = { name: "", price: 0, stock: 0 };
      this.showCreate = false;
      this.fetchStats();
    }
  }
};
</script>


<style scoped>
.dashboard {
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
}

/* Main Content */
.main-content {
  margin-left: 220px; /* sidebar width */
  padding: 2rem;
  flex: 1;
  background: #f0f2f5;
}

/* Page Title */
.page-title {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #333;
}

/* Stats Cards */
.stats {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.card {
  flex: 1;
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  text-align: center;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-3px);
}

.card h3 {
  margin-bottom: 0.5rem;
  color: #555;
}

.card p {
  font-size: 1.8rem;
  font-weight: bold;
  color: #222;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal {
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.modal input {
  width: 100%;
  padding: 0.6rem;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.btn {
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.btn-save {
  background: #4caf50;
  color: #fff;
}

.btn-cancel {
  background: #f44336;
  color: #fff;
}
</style>
