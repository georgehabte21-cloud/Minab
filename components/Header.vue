<template>
  <header class="fixed bg-mode-dark dark:bg-white top-0 left-0 w-full z-[9999]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-x-5">
          <img
            src="public/images/logo-light-large.svg"
            alt="minab"
            class="h-8 md:h-10 w-auto object-contain dark:hidden"
          />
          <img
            src="public/images/logo-dark-large.svg"
            alt="minab"
            class="h-8 md:h-10 w-auto object-contain hidden dark:block"
          />
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden xl:flex items-center space-x-10 text-lg">
          <NuxtLink
            to="/"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Home
          </NuxtLink>

          <NuxtLink
            to="#About"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            About
          </NuxtLink>

          
          <NuxtLink
            to="#Services"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Services
          </NuxtLink>

          <NuxtLink
            to="#Teams"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Teams
          </NuxtLink>

          <NuxtLink
            to="#Projects"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Projects
          </NuxtLink>

          <NuxtLink
            to="#Products"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Products
          </NuxtLink>

          <NuxtLink
            to="#Partners"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Partners
          </NuxtLink>

          <NuxtLink
            to="#Contact"
            exact-active-class="!text-white font-bold"
            class="relative text-gray-500 dark:text-gray-400 hover:font-semibold hover:z-10 transition-all duration-200"
          >
            Contact
          </NuxtLink>
        </nav>
        <!-- Theme toggle -->
        <div class="flex items-center gap-2">
          <div class="mr-5">
            <ClientOnly>
              <button
                @click="toggleTheme"
                class="hover:bg-primary-lite-2 hover:dark:bg-minab-dark-section rounded-full lg:p-1.5 p-1 duration-200"
              >
                <svg
                  v-if="colorMode.preference === 'dark'"
                  xmlns="http://www.w3.org"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="w-5 h-5 text-primary"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 3v2.25m0 13.5V21m8.902-8.902h-2.25M5.348 12h-2.25m15.356-6.364l-1.591 1.591M6.818 17.182l-1.591 1.591m12.728 0l-1.591-1.591M6.818 6.818L5.227 5.227M12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a6.75 6.75 0 11-13.5 0 6.75 6.75 0 0113.5 0z"
                  />
                </svg>
                <svg
                  v-else-if="colorMode.preference === 'light'"
                  xmlns="http://www.w3.org"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="w-5 h-5 text-primary"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="w-5 h-5 text-primary"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              </button>
            </ClientOnly>
          </div>

          <!-- Mobile Hamburger -->
          <div class="flex items-center gap-x-2 xl:hidden">
            <button
              type="button"
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="bg-primary dark:bg-white inline-flex items-center justify-center p-2 rounded-md text-gray-200 dark:text-purple-600 hover:text-white hover:bg-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-lite focus:ring-white"
            >
              <span class="sr-only">Open main menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="block h-6 w-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Dropdown -->
    <!-- Mobile Menu Dropdown -->
    <div
      v-if="mobileMenuOpen"
      class="xl:hidden bg-black dark:bg-white w-full shadow-md"
    >
      <nav class="flex flex-col space-y-0.25 p-1 text-lg">
        <NuxtLink
          v-for="page in pages"
          :key="page.name"
          :to="page.href"
          @click="setActivePage(page.name)"
          :class="[
            'px-3 py-0.5 rounded transition-colors duration-200',
            activePage === page.name ? 'text-white font-bold' : 'text-gray-300',
          ]"
        >
          {{ page.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";

const colorMode = useColorMode();
const mobileMenuOpen = ref(false);

// Active page state
const activePage = ref("Home");

// Define pages
const pages = [
  { name: "Home", label: "Home", href: "/" },
  { name: "About", label: "About", href: "#About" },
  { name: "Services", label: "Services", href: "#Services" },
  { name: "Teams", label: "Teams", href: "#Teams" },
  { name: "Projects", label: "Projects", href: "#Projects" },
  { name: "Products", label: "Products", href: "#Products" },
  { name: "Partners", label: "Partners", href: "#Partners" },
  { name: "Contact", label: "Contact", href: "#Contact" },
];

// Set active page on click
const setActivePage = (pageName) => {
  activePage.value = pageName;
};

// Theme toggle
const toggleTheme = () => {
  if (colorMode.preference === "dark") {
    colorMode.preference = "light";
  } else if (colorMode.preference === "light") {
    colorMode.preference = "system";
  } else {
    colorMode.preference = "dark";
  }
};
</script>
