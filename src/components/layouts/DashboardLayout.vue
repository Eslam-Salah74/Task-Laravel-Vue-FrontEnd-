<template>
  <div class="dashboard-layout">
    <Sidebar @logout="logout" />
    <div class="main-content">
      <router-view /> <!-- This will render the page content -->
    </div>
  </div>
</template>

<script>
import Sidebar from "../dashboard/Sidebar.vue";

export default {
  name: "DashboardLayout",
  components: { Sidebar },
  methods: {
    logout() {
      localStorage.removeItem("token");
      this.$router.push("/");
    }
  }
};
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  margin-left: 220px; /* sidebar width */
  flex: 1;
  padding: 2rem;
  background: #f0f2f5;
}
</style>
