<script setup>
import Footer from "@/components/Footer.vue"
import SubscribeCard from "@/components/SubscribeCard.vue"
import Navbar from "@/components/Navbar.vue"
</script>

<template>
   <div>
    <Navbar/>
    <div class="flex justify-center mt-[100px]">
        <div class="w-[840px] h-[289px] flex flex-col items-center">
            <div class="w-[385px] h-[77px]">
                <h1 class="text-[64px] font-semibold leading-[77.45px] tracking-[-0.04em] text-center text-black">
                    Blog & Article
                </h1>
            </div>
            <div class="w-[840px] h-[28px] mt-6">
                <p class="text-[16px] font-normal leading-[28px] text-center text-[#00000099]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
                </p>
            </div>
            <div class="mt-[80px] w-[700px] h-[80px] border-2 rounded-[24px] flex justify-between items-center">
                <p class="text-[14px] ml-6 font-medium leading-[16.94px] tracking-[-0.02em] text-left text-[#00000066]">
                    Search article, news or recipe...
                </p>
                <div class="w-[160px] h-[60px] mr-2 rounded-[16px] cursor-pointer bg-black flex justify-center items-center">
                    <p class="text-white text-[14px] font-semibold leading-[16.94px] tracking-[-0.02em] text-left">
                        Search
                    </p>
                </div>
            </div>
        </div>
    </div>
    <div class="w-[1280px] h-[1360px] mt-[50px] flex justify-center">
        <div class="w-[840px] h-[1360px]">
            <div class="w-[840px] h-[200px] flex">
                <div class="w-[290px] h-[200px] rounded-[20px]">
                    <img src="@/assets/image/pasta.svg" alt="Pasta">
                </div>
                <div class="ml-[40px] w-[510px] h-[200px]">
                    <div class="w-[375px] h-[29px] mt-2">
                        <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.02em] text-left text-black">
                            Crochet Projects for Noodle Lovers
                        </h6>
                    </div>
                    <div class="w-[510px] h-[56px] mt-4">
                        <p class="text-[16px] font-normal leading-[28px] text-left text-[#00000099]">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim
                        </p>
                    </div>
                    <div class="w-[320px] h-[40px] mt-10 flex items-center">
                        <div class="w-[40px] h-[40px]">
                            <img src="@/assets/icons/wade.svg" alt="Wade">
                        </div>
                        <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                            Wade Warren
                        </p>
                        <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                            12 November 2021
                        </p>
                    </div>
                </div>
            </div>
            <div class="w-[840px] h-[200px] flex mt-[30px]">
                <div class="w-[290px] h-[200px] rounded-[20px]">
                    <img src="@/assets/image/vegetarian.svg" alt="Vegetarian">
                </div>
                <div class="ml-[40px] w-[510px] h-[200px]">
                    <div class="w-[437px] h-[29px] mt-2">
                        <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.02em] text-left text-black">
                            10 Vegetarian Recipes To Eat This Month
                        </h6>
                    </div>
                    <div class="w-[510px] h-[56px] mt-4">
                        <p class="text-[16px] font-normal leading-[28px] text-left text-[#00000099]">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim
                        </p>
                    </div>
                    <div class="w-[340px] h-[40px] mt-10 flex items-center">
                        <div class="w-[40px] h-[40px]">
                            <img src="@/assets/icons/robert.svg" alt="Robert">
                        </div>
                        <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                            Robert Fox
                        </p>
                        <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                            12 November 2021
                        </p>
                    </div>
                </div>
            </div>
            <div class="w-[840px] h-[200px] flex mt-[30px]">
                <div class="w-[290px] h-[200px] rounded-[20px]">
                    <img src="@/assets/image/chef-professional.svg" alt="Chef">
                </div>
                <div class="ml-[40px] w-[510px] h-[200px]">
                    <div class="w-[458px] h-[29px] mt-2">
                        <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.02em] text-left text-black">
                            Full Guide to Becoming a Professional Chef
                        </h6>
                    </div>
                    <div class="w-[510px] h-[56px] mt-4">
                        <p class="text-[16px] font-normal leading-[28px] text-left text-[#00000099]">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim
                        </p>
                    </div>
                    <div class="w-[340px] h-[40px] mt-10 flex items-center">
                        <div class="w-[40px] h-[40px]">
                            <img src="@/assets/icons/dianne.svg" alt="Dianne">
                        </div>
                        <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                            Dianne Russell
                        </p>
                        <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                            12 November 2021
                        </p>
                    </div>
                </div>
            </div>
            <div class="w-[840px] h-[200px] flex mt-[30px]">
                <div class="w-[290px] h-[200px] rounded-[20px]">
                    <img src="@/assets/image/lasagna.svg" alt="Lasagna">
                </div>
                <div class="ml-[40px] w-[510px] h-[200px]">
                    <div class="w-[415px] h-[29px] mt-2">
                        <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.02em] text-left text-black">
                            Simple & Delicious Vegetarian Lasagna
                        </h6>
                    </div>
                    <div class="w-[510px] h-[56px] mt-4">
                        <p class="text-[16px] font-normal leading-[28px] text-left text-[#00000099]">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim
                        </p>
                    </div>
                    <div class="w-[340px] h-[40px] mt-10 flex items-center">
                        <div class="w-[40px] h-[40px]">
                            <img src="@/assets/icons/leslie.svg" alt="Leslie">
                        </div>
                        <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                            Leslie Alexander
                        </p>
                        <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                            12 November 2021
                        </p>
                    </div>
                </div>
            </div>
            <div class="w-[840px] h-[200px] flex mt-[30px]">
                <div class="w-[290px] h-[200px] rounded-[20px]">
                    <img src="@/assets/image/pinto.svg" alt="Pinto">
                </div>
                <div class="ml-[40px] w-[510px] h-[200px]">
                    <div class="w-[406px] h-[29px] mt-2">
                        <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.02em] text-left text-black">
                            Plantain and Pinto Stew with Aji Verde
                        </h6>
                    </div>
                    <div class="w-[510px] h-[56px] mt-4">
                        <p class="text-[16px] font-normal leading-[28px] text-left text-[#00000099]">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim
                        </p>
                    </div>
                    <div class="w-[340px] h-[40px] mt-10 flex items-center">
                        <div class="w-[40px] h-[40px]">
                            <img src="@/assets/icons/henry.svg" alt="Henry">
                        </div>
                        <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                            Courtney Henry
                        </p>
                        <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                            12 November 2021
                        </p>
                    </div>
                </div>
            </div>
            <div class="w-[840px] h-[200px] flex mt-[30px]">
                <div class="w-[290px] h-[200px] rounded-[20px]">
                    <img src="@/assets/image/asissant.svg" alt="Asisant">
                </div>
                <div class="ml-[40px] w-[510px] h-[200px]">
                    <div class="w-[448px] h-[29px] mt-2">
                        <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.02em] text-left text-black">
                            We’re Hiring a Communications Assistant!
                        </h6>
                    </div>
                    <div class="w-[510px] h-[56px] mt-4">
                        <p class="text-[16px] font-normal leading-[28px] text-left text-[#00000099]">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim
                        </p>
                    </div>
                    <div class="w-[340px] h-[40px] mt-10 flex items-center">
                        <div class="w-[40px] h-[40px]">
                            <img src="@/assets/icons/albert.svg" alt="Albert">
                        </div>
                        <p class="ml-2 font-bold text-black text-[16px] leading-[19.36px] tracking-[-0.02em]">
                            Albert Flores
                        </p>
                        <p class="ml-[50px] font-medium text-[14px] leading-[16.94px] text-[#00000099]">
                            12 November 2021
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <div class="w-[400px] h-[479px]">
            <div class="w-[188px] h-[39px] ml-4">
                <h2 class="text-black text-[32px] font-semibold leading-[38.73px] tracking-[-0.04em] text-left">
                    Tasty Recipe
                </h2>
                <div class="w-[400px] h-[120px] flex items-start gap-4 mt-4">
                    <div class="w-[180px] h-[120px]">
                        <img src="@/assets/image/meatballs.svg" alt="Meat" class="rounded-[22px]" />
                    </div>
                    <div class="flex flex-col justify-between">
                        <h6 class="w-[196px] h-[56px] mt-2 text-black text-[20px] font-semibold leading-[28px] tracking-[-0.04em] text-left">
                            Chicken Meatball with Creamy Chees...
                        </h6>
                        <p class="text-[14px] mt-6 font-medium leading-[16.94px] tracking-[-0.02em] text-left text-black/60">
                            By Andreas Paula
                        </p>
                    </div>
                </div>
                <div class="w-[400px] h-[120px] flex items-start gap-4 mt-4">
                    <div class="w-[180px] h-[120px]">
                        <img src="@/assets/image/chicken-salad.svg" alt="Chiken" class="rounded-[22px]" />
                    </div>
                    <div class="flex flex-col justify-between">
                        <h6 class="w-[196px] h-[56px] mt-2 text-black text-[20px] font-semibold leading-[28px] tracking-[-0.04em] text-left">
                            The Creamiest Creamy Chicken an...
                        </h6>
                        <p class="text-[14px] mt-6 font-medium leading-[16.94px] tracking-[-0.02em] text-left text-black/60">
                            By Andreas Paula
                        </p>
                    </div>
                </div>
                <div class="w-[400px] h-[120px] flex items-start gap-4 mt-4">
                    <div class="w-[180px] h-[120px]">
                        <img src="@/assets/image/chicken-rice.svg" alt="ChikenRice" class="rounded-[22px]" />
                    </div>
                    <div class="flex flex-col justify-between">
                        <h6 class="w-[196px] h-[56px] mt-2 text-black text-[20px] font-semibold leading-[28px] tracking-[-0.04em] text-left">
                            The Best Easy One Pot Chicken and Rice
                        </h6>
                        <p class="text-[14px] mt-6 font-medium leading-[16.94px] tracking-[-0.02em] text-left text-black/60">
                            By Andreas Paula
                        </p>
                    </div>
                </div>
            </div>
            <div class=" mt-[480px] ml-4">
                <div class="relative w-[400px] h-[434px] flex justify-center">
                    <div class="mt-10 absolute">
                        <img src="@/assets/image/dont-foget.svg" alt="Advise" class="w-[117px] h-[60px]">
                    </div>
                    <img src="@/assets/image/advise-food.svg" alt="Advise" class="absolute mt-[90px]">
                    <img src="@/assets/image/bg-advise.svg" alt="Advise">
                </div>
            </div>
        </div>
    </div>
    <div class="flex items-center justify-center gap-[16px] mt-[90px]">
        <div class="w-[64px] h-[64px] rounded-[16px] bg-black flex items-center justify-center">
            <p class="font-bold text-[18px] text-white leading-[21.78px] tracking-[-0.02em]">1</p>
        </div>
        <div class="w-[64px] h-[64px] rounded-[16px] border border-[#0000001A] flex items-center justify-center">
            <p class="font-bold text-[18px] text-black leading-[21.78px] tracking-[-0.02em]">2</p>
        </div>
        <div class="w-[64px] h-[64px] rounded-[16px] border border-[#0000001A] flex items-center justify-center">
            <p class="font-bold text-[18px] text-black leading-[21.78px] tracking-[-0.02em]">3</p>
        </div>
        <div class="w-[64px] h-[64px] rounded-[16px] border border-[#0000001A] flex items-center justify-center">
            <p class="font-bold text-[18px] text-black leading-[21.78px] tracking-[-0.02em]">4</p>
        </div>
        <div class="w-[64px] h-[64px] rounded-[16px] border border-[#0000001A] flex items-center justify-center">
            <p class="font-bold text-[18px] text-black leading-[21.78px] tracking-[-0.02em]">5</p>
        </div>
        <div class="w-[64px] h-[64px] rounded-[16px] border border-[#0000001A] flex items-center justify-center">
            <p class="font-bold text-[18px] text-black leading-[21.78px] tracking-[-0.02em]">...</p>
        </div>
        <div class="w-[64px] h-[64px] rounded-[16px] border border-[#0000001A] flex items-center justify-center">
            <p class="font-bold text-[18px] text-black leading-[21.78px] tracking-[-0.02em]">)</p>
        </div>
    </div>
    <SubscribeCard/>
    <Footer/>
   </div>
</template>
