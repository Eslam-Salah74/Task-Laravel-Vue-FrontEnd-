<template>
  <div>
    <h2>Login</h2>

    <form @submit.prevent="login">
      <input type="email" v-model="email" placeholder="Email" required />
      <input type="password" v-model="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>

    <p>
      No account?
      <router-link to="/register">Register here</router-link>
    </p>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
name: "AuthLogin",
  data() {
    return {
      email: "",
      password: ""
    };
  },
  methods: {
    async login() {
      try {
        const res = await api.post("/auth/login", {
          email: this.email,
          password: this.password
        });

        localStorage.setItem("token", res.data.token);
        this.$router.push("/dashboard");

      } catch (error) {
        alert("Invalid email or password");
      }
    }
  }
};
</script>
