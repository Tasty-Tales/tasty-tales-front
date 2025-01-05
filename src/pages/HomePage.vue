<script setup>
import Navbar from "@/components/Navbar.vue"
import Categories from "@/components/Categories.vue"
import SimpleRecipes from "@/components/SimpleRecipes.vue"
import ChefComponent from "@/components/ChefComponent.vue"
import InstagramComponent from "@/components/InstagramComponent.vue"
import DeliciouseRecipes from "@/components/DeliciouseRecipes.vue"
import SubscribeCard from "@/components/SubscribeCard.vue"
import Footer from "@/components/Footer.vue"
</script>

<template>
    <div>
        <Navbar/>
        <div class="w-[1280px] h-[640px] mt-[50px] border-t-[12px] border-[#FFFFFF] flex mx-auto">
            <div class="w-[620px] h-[640px] rounded-l-[50px] relative bg-[#E7FAFE]">
                <div class="w-[156px] h-[45px] absolute top-12 left-[60px] shadow-custom pl-4 bg-white rounded-[30px] flex items-center gap-4">
                    <img src="@/assets/icons/recipe.svg" alt="Recipe" class="w-5 h-5">
                    <p class="cursor-pointer text-[14px] font-semibold leading-[16.94px] tracking-[-0.02em] text-black">
                        Hot Recipes
                    </p>
                </div>
                <h1 class="w-[520px] h-[154px] absolute top-[130px] left-[60px] font-inter text-[64px] font-semibold leading-[77.45px] tracking-[-0.04em] text-black">
                    Spicy delicious chicken wings
                </h1>
                <p class="w-[520px] h-[56px] absolute top-[320px] left-[60px] text-[18px] font-normal leading-[28px] text-[#00000099]">
                    Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <div class="w-[139px] h-[40px] absolute top-[400px] left-[60px] bg-gray-200 rounded-[30px] flex items-center gap-2">
                    <img src="@/assets/icons/timer-icon.svg" alt="Time" class="ml-3">
                    <p class="text-[14px] font-medium leading-[16.94px] tracking-[-0.02em] text-left text-[#00000099]">
                        30 Minutes
                    </p>
                </div>
                <div class="w-[119px] h-[40px] absolute top-[400px] left-[220px] bg-gray-200 rounded-[30px] flex items-center gap-2">
                    <img src="@/assets/icons/fork-knife-icon.svg" alt="Forkknife" class="ml-3">
                    <p class="text-[14px] font-medium leading-[16.94px] tracking-[-0.02em] text-left text-[#00000099]">
                        Chicken
                    </p>
                </div>
                <div class="w-[163px] h-[50px] absolute top-[545px] left-[60px] flex items-center gap-4">
                    <img src="@/assets/icons/person.svg" alt="Person" class="w-[50px] h-[50px]">
                    <div>
                        <p class="text-[16px] font-bold leading-[19.36px] mb-2">John Smith</p>
                        <p class="text-[14px] font-medium leading-[16.94px]">15 March 2022</p>
                    </div>
                </div>
                <div class="cursor-pointer w-[200px] h-[60px] absolute top-[545px] left-[360px] rounded-2xl bg-black flex items-center justify-center">
                    <p class="text-[14px] font-semibold leading-[16.94px] text-white">View Recipes</p>
                    <img src="@/assets/icons/play-circle.svg" alt="Play" class="ml-2">
                </div>
            </div>
            <div class="w-[660px] h-[640px]">
                <img src="@/assets/icons/mask-group.svg" alt="Meat" class="w-full h-full rounded-r-[50px]">
            </div>
            <div class="w-[150px] h-[150px] absolute top-[200px] left-[600px]">
                <img src="@/assets/icons/badge-icon.svg" alt="Badge">
            </div>
        </div>
        <categories/>
        <simple-recipes/>
        <chef-component/>
        <instagram-component/>
        <deliciouse-recipes/>
        <subscribe-card/>
        <Footer/>
    </div>
</template>
