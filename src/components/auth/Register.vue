<template>
  <div>
    <h2>Register</h2>

    <form @submit.prevent="register">
      <input type="text" v-model="name" placeholder="Name" required />
      <input type="email" v-model="email" placeholder="Email" required />
      <input type="password" v-model="password" placeholder="Password" required />
      <button type="submit">Register</button>
    </form>

    <p>
      Already have an account?
      <router-link to="/">Login</router-link>
    </p>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
name: "AuthRegister",
  data() {
    return {
      name: "",
      email: "",
      password: ""
    };
  },
  methods: {
    async register() {
      try {
        await api.post("/auth/register", {
          name: this.name,
          email: this.email,
          password: this.password
        });

        alert("Account created. Please login.");
        this.$router.push("/");

      } catch (error) {
        alert("Error registering.");
      }
    }
  }
};
</script>
