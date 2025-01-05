<script setup>
import Footer from "@/components/Footer.vue"
import CheckoutRecipes from "@/components/CheckoutRecipes.vue"
import SubscribeCard from "@/components/SubscribeCard.vue"
import QuestionAnswer from "@/components/QuestionAnswer.vue"
import Navbar from "@/components/Navbar.vue"
</script>

<template>
<div>
    <Navbar/>
    <div class="flex justify-center mt-[100px]">
    <div class="w-[1280px] h-[1000px]">
        <div class="w-[1221px] h-[253px] flex flex-col items-center">
            <div class="w-[1221px] h-[77px]">
                <h1 class="text-[64px] text-black font-semibold leading-[77.45px] tracking-[-0.04em] text-center">
                    Full Guide to Becoming a Professional Chef
                </h1>
            </div>
            <div class="w-[340px] h-[40px] mt-10 flex items-center">
                <div class="w-[40px] h-[40px]">
                    <img src="@/assets/icons/person.svg" alt="John">
                </div>
                <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                    John Smith
                </p>
                <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                    15 March 2022
                </p>
            </div>
            <div class="w-[1059px] h-[56px] mt-[40px]">
                <p class="font-normal text-[16px] leading-[28px] text-center text-[#00000099]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac ultrices odio. Nulla at congue diam, at dignissim turpis. Ut vehicula sed velit a faucibus. In feugiat vestibulum velit vel pulvinar.
                </p>
            </div>
        </div>
        <div class="w-[1280px] h-[600px] mt-[50px]">
            <img src="@/assets/image/chef-01.svg" alt="Chef">
        </div>
    </div>
</div>
<QuestionAnswer/>
<SubscribeCard/>
<CheckoutRecipes/>
<Footer/>
</div>
</template>
