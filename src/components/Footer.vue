<script setup>

</script>

<template>
    <div class="w-full max-w-[1280px] h-auto mt-[100px] mx-auto flex flex-col items-center justify-center relative p-4 sm:p-6 lg:p-8">
        <div class="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div class="w-full sm:w-[400px] h-auto">
                <div class="w-[110px] h-[30px]">
                    <img src="@/assets/icons/logo-icon.svg" alt="Logo" class="w-full h-auto">
                </div>
                <div class="mt-4 sm:mt-0">
                    <p class="text-[#00000099] text-[14px] sm:text-[16px] font-normal leading-[20px] sm:leading-[28px] text-left">
                        Lorem ipsum dolor sit amet, consectetuipisicing elit,
                    </p>
                </div>
            </div>
            <div class="w-full sm:w-[400px] h-auto mt-4 sm:mt-0 flex justify-end">
                <ul class="flex flex-wrap justify-center sm:justify-end space-x-4 sm:space-x-6 text-black text-[14px] sm:text-[16px] font-medium leading-[19.36px] tracking-[-0.02em] text-center sm:text-right">
                    <li><RouterLink class="hover:text-black" to="/recipes" active-class="text-green-500">Recipes</RouterLink></li>
                    <li><RouterLink class="hover:text-black" to="/blog" active-class="text-green-500">Blog</RouterLink></li>
                    <li><RouterLink class="hover:text-black" to="/contact-us" active-class="text-green-500">Contact</RouterLink></li>
                    <li><RouterLink class="hover:text-black" to="/about-us" active-class="text-green-500">About us</RouterLink></li>
                </ul>
            </div>
        </div>
        <div class="w-full border-t-[1px] border-t-[#0000001A] mt-[20px] sm:mt-[35px]"></div>
        <div class="w-full flex justify-center items-center mt-[30px] sm:mt-[65px]">
            <p class="text-[14px] sm:text-[18px] font-normal leading-[20px] sm:leading-[22.68px] tracking-[-0.02em] text-center">
                © 2025 Flowbase. Powered by Webflow
            </p>
        </div>
        <div class="absolute bottom-4 right-4 flex space-x-6 sm:space-x-8">
            <img src="@/assets/icons/facebook-icon.svg" alt="Facebook" class="w-[16px] sm:w-[9.92px] h-[16px] sm:h-[19.84px]">
            <img src="@/assets/icons/twitter-icon.svg" alt="Twitter" class="w-[20px] sm:w-[22px] h-[16px] sm:h-[17.88px]">
            <img src="@/assets/icons/instagram-icon.svg" alt="Instagram" class="w-[20px] sm:w-[22px] h-[20px] sm:h-[22px]">
        </div>
    </div>
</template>
