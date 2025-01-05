<script setup>
import Footer from "@/components/Footer.vue"
import CheckoutRecipes from "@/components/CheckoutRecipes.vue"
import SubscribeCard from "@/components/SubscribeCard.vue"
import Navbar from "@/components/Navbar.vue"
</script>

<template>
<div>
    <Navbar/>
    <div class="flex ml-12 items-center mt-[50px]">
    <div class="w-[1280px] h-[733px]">
    <div class="w-[1280px] h-[77px] mt-10 flex justify-center">
        <h1 class="font-semibold text-[64px] text-black leading-[77.45px] tracking-[-0.04em]">
            Contact us
        </h1>
    </div>
    <div class="w-[1280px] h-[733px] flex mt-10">
    <div class="w-[400px] h-[472px] rounded-[20px] bg-custom-gradient flex items-center justify-center">
      <img src="@/assets/image/chef001.svg" alt="Chef">
    </div>
    <div class="w-[840px] h-[576px] flex flex-col items-start justify-center pl-6">
      <form class="w-full">
        <div class="grid grid-cols-2 gap-8">
          <div class="flex flex-col">
            <label class="mb-2 text-[12px] text-[#00000099] font-medium leading-[20px] tracking-[0.08em] text-left">
              NAME
            </label>
            <input
              type="text"
              placeholder="Enter your name..."
              class="w-[400px] h-[60px] rounded-[16px] border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
          <div class="flex flex-col">
            <label class="mb-2 text-[12px] text-[#00000099] font-medium leading-[20px] tracking-[0.08em] text-left">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="Your email address..."
              class="w-[400px] h-[60px] rounded-[16px] border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
          <div class="flex flex-col">
            <label class="mb-2 text-[12px] text-[#00000099] font-medium leading-[20px] tracking-[0.08em] text-left">
              SUBJECT
            </label>
            <input
              type="text"
              placeholder="Enter subject..."
              class="w-[400px] h-[60px] rounded-[16px] border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
          <div class="flex flex-col">
            <label class="mb-2 text-[12px] text-[#00000099] font-medium leading-[20px] tracking-[0.08em] text-left">
              ENQUIRY TYPE
            </label>
            <select
              class="w-[400px] h-[60px] bg-white rounded-[16px] border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Advertising</option>
              <option>Menu</option>
              <option>Catering Servise</option>
              <option>Delivery</option>
              <option>Special</option>
              <option>Table reservation</option>
            </select>
          </div>
        </div>
        <div class="flex flex-col mt-6">
          <label class="mb-2 text-[12px] text-[#00000099] font-medium leading-[20px] tracking-[0.08em] text-left">
            MESSAGES
          </label>
          <textarea
            placeholder="Enter your messages..."
            class="w-[840px] h-[200px] rounded-[16px] border focus:outline-none focus:ring-2 focus:ring-blue-500">
        </textarea>
        </div>
      </form>
      <div class="w-[180px] mt-14 h-[64px] rounded-[16px] bg-black flex justify-center items-center">
        <p class="text-center text-[16px] font-semibold leading-[24px] tracking-[-0.02em] text-white">
            Submit
         </p>
        </div>
    </div>
  </div>
</div>
</div>
<SubscribeCard/>
<CheckoutRecipes/>
<Footer/>
</div>
</template>
