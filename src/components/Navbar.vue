<script>
import { RouterLink } from 'vue-router';


</script>

<template>
    <nav class="flex items-center justify-between w-[1280px] h-[30px] mt-[40px] mx-auto">
      <div class="w-[110px] h-[30px] ml-[30px]">
        <img alt="Logo-icon" src="@/assets/icons/logo-icon.svg">
      </div>
      <ul class="flex items-center justify-center space-x-6 w-[505px] h-[19px] text-base text-black">
        <li>
          <RouterLink class="hover:text-black" to="/" active-class="text-green-500">Home</RouterLink>
        </li>
        <li>
          <RouterLink class="hover:text-black" to="/recipes" active-class="text-green-500">Recipes</RouterLink>
        </li>
        <li>
          <RouterLink class="hover:text-black" to="/blog" active-class="text-green-500">Blog</RouterLink>
        </li>
        <li>
          <RouterLink class="hover:text-black" to="/contact-us" active-class="text-green-500">Contact</RouterLink>
        </li>
        <li>
          <RouterLink class="hover:text-black" to="/about-us" active-class="text-green-500">About us</RouterLink>
        </li>
      </ul>
      <div class="flex items-center space-x-6 mr-[30px]">
        <img alt="facebook" src="@/assets/icons/facebook-icon.svg">
        <img alt="twitter" src="@/assets/icons/twitter-icon.svg">
        <img alt="instagram" src="@/assets/icons/instagram-icon.svg">
      </div>
    </nav>
    <div class="w-[1440px] border-t-[1px] border-[#0000001A] mt-[40px]">
      <img alt="vector" src="@/assets/icons/horizontal-vector.svg">
    </div>
  </template>
  