<script setup>
import Footer from "@/components/Footer.vue"
import RecommendationComponent from "@/components/RecommendationComponent.vue"
import SubscribeCard from "@/components/SubscribeCard.vue"
import DirectionsComponent from "@/components/DirectionsComponent.vue"
import IngredientComponent from "@/components/IngredientComponent.vue"
import Navbar from "@/components/Navbar.vue"
</script>

<template>
   <div>
    <navbar/>
    <div class="flex justify-center">
       <div class="w-[1280px] h-[1003px] mt-[100px]">
           <div class="w-full h-[175px] flex justify-between items-center">
               <div class="w-[777px] h-[175px] relative">
                   <div class="w-full h-[77px]">
                       <h1 class="text-black text-[64px] font-semibold leading-[70.45px] tracking-[-0.01em] text-left">
                           Health Japanese Fried Rice
                       </h1>
                   </div>
                   <div class="w-[699px] h-[50px] mt-11 flex justify-between items-center">
                       <div class="w-[163px] h-[50px] absolute flex items-center gap-4">
                           <img src="@/assets/icons/person.svg" alt="Person" class="w-[50px] h-[50px]">
                           <div>
                               <p class="text-[16px] font-bold leading-[19.36px] mb-2">John Smith</p>
                               <p class="text-[14px] font-medium leading-[16.94px]">15 March 2022</p>
                           </div>
                       </div>
                       <img src="@/assets/icons/vertical-vector.svg" alt="Vector" class="ml-[200px]">
                       <div class="h-[40px] w-[113px] mt-4 flex justify-between">
                           <img src="@/assets/icons/timer-icon.svg" alt="Time" class="w-[24px] h-[24px]">
                           <div class="w-[73px] h-[40px]">
                               <p class=" text-[12px] font-medium leading-[14.52px] tracking-[0.1em] text-left text-black">
                                   PREP TIME
                               </p>
                               <p class=" h-[17px] w-[73px] text-[14px] font-medium leading-[16.94px] tracking-[-0.02em] text-left text-[#00000099]">
                                   30 Minutes
                               </p>
                           </div>
                       </div>
                       <img src="@/assets/icons/vertical-vector.svg" alt="Vector" class="ml-[10px]">
                       <div class="h-[40px] w-[113px] mt-4 flex justify-between">
                           <img src="@/assets/icons/timer-icon.svg" alt="Time" class="w-[24px] h-[24px]">
                           <div class="w-[73px] h-[40px]">
                               <p class=" text-[12px] font-medium leading-[14.52px] tracking-[0.1em] text-left text-black">
                                   PREP TIME
                               </p>
                               <p class=" h-[17px] w-[73px] text-[14px] font-medium leading-[16.94px] tracking-[-0.02em] text-left text-[#00000099]">
                                   30 Minutes
                               </p>
                           </div>
                       </div>
                       <img src="@/assets/icons/vertical-vector.svg" alt="Vector" class="ml-[10px]">
                       <div class="h-[24px] w-[87px] flex justify-between">
                           <img src="@/assets/icons/fork-knife-icon.svg" alt="Fork" class="h-[24px] w-[24px]">
                           <p class="mt-1 ml-3 h-[17px] w-[53px] text-[14px] font-medium leading-[16.94px] tracking-[-0.02em] text-left text-[#00000099]">
                               Chicken
                           </p>
                       </div>
                   </div>
               </div>
               <div class="w-[200px] h-[111px] mt-8 flex justify-between items-center">
                   <div class="w-[80px] h-[111px]">
                       <img src="@/assets/icons/printer.svg" alt="Printer" class="w-[80px] h-[80px]">
                       <p class="mt-4 ml-5 w-[41px] h-[15px] text-black text-[12px] font-medium leading-[14.52px] tracking-[0.1em] text-center">
                           PRINT
                       </p>
                   </div>
                   <div class="w-[80px] h-[111px]">
                       <img src="@/assets/icons/share.svg" alt="Share" class="w-[80px] h-[80px]">
                       <p class="mt-4 ml-5 w-[41px] h-[15px] text-black text-[12px] font-medium leading-[14.52px] tracking-[0.1em] text-center">
                           SHARE
                       </p>
                   </div>
               </div>
           </div>
           <div class="w-full h-[600px] mt-[60px] flex gap-8">
               <div class="w-[840px] h-[600px]">
                   <video class="rounded-[30px] w-full h-full object-cover" controls>
                       <source src="@/assets/video/022.mp4" type="video/mp4">
                   </video>
               </div>
               <div class="w-[400px] h-[600px] bg-[#E7FAFE] rounded-[30px] flex flex-col items-center">
                   <div class="w-[223px] h-[29px] mt-9 mr-[120px]">
                       <h6 class="text-[24px] font-semibold leading-[29.05px] tracking-[-0.04em] text-black">
                           Nutrition Information
                       </h6>
                   </div>
                   <div class="mt-6 w-[336px] h-[38px] border-b-[1px]">
                       <div class="flex justify-between items-center">
                           <p class="w-[66px] h-[22px] text-[#00000099] text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-left">
                               Calories
                           </p>
                           <p class="w-[80px] h-[22px] text-black text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-right">
                               219.9 kcal
                           </p>
                       </div>
                   </div>
                   <div class="mt-6 w-[336px] h-[38px] border-b-[1px]">
                       <div class="flex justify-between items-center">
                           <p class="w-[66px] h-[22px] text-[#00000099] text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-left">
                               Total Fat
                           </p>
                           <p class="w-[80px] h-[22px] text-black text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-right">
                               10.7 g
                           </p>
                       </div>
                   </div>
                   <div class="mt-6 w-[336px] h-[38px] border-b-[1px]">
                       <div class="flex justify-between items-center">
                           <p class="w-[66px] h-[22px] text-[#00000099] text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-left">
                               Protein
                           </p>
                           <p class="w-[80px] h-[22px] text-black text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-right">
                               7.9 g
                           </p>
                       </div>
                   </div>
                   <div class="mt-6 w-[336px] h-[38px] border-b-[1px]">
                       <div class="flex justify-between items-center">
                           <p class="w-[66px] h-[22px] text-[#00000099] text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-left">
                               Carbohydrate
                           </p>
                           <p class="w-[80px] h-[22px] text-black text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-right">
                               22.3 g
                           </p>
                       </div>
                   </div>
                   <div class="mt-6 w-[336px] h-[38px] border-b-[1px]">
                       <div class="flex justify-between items-center">
                           <p class="w-[66px] h-[22px] text-[#00000099] text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-left">
                               Cholesterol
                           </p>
                           <p class="w-[80px] h-[22px] text-black text-[18px] font-medium leading-[21.78px] tracking-[-0.04em] text-right">
                               37.4 mg
                           </p>
                       </div>
                   </div>
                   <div class="w-[336px] h-[55px] mt-[150px]">
                       <p class="text-center text-[#00000099] text-[18px] font-medium leading-[21.78px] tracking-[-0.04em]">
                           adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                       </p>
                   </div>
               </div>
           </div>
           <div class="w-[1280px] h-[84px] mt-[60px]">
               <p class="text-[#00000099] text-[16px] font-normal leading-[28px] text-left">
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
               </p>
           </div>
       </div>
   </div>
   <IngredientComponent/>
   <DirectionsComponent/>
   <SubscribeCard/>
   <RecommendationComponent/>
   <Footer/>
   </div>
</template>
