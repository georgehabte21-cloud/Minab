<template>
  <section
    id="Projects"
    class="bg-black dark:bg-soft-2 text-white dark:text-black min-h-screen flex flex-col px-6 lg:px-16 pt-16 overflow-hidden"
  >
    <h1 class="text-2xl ml-4 mb-4">OUR PROJECTS</h1>

    <div class="ml-4 mr-4 mb-6">
      <div class="flex justify-between items-center">
        <h2 class="text-4xl lg:text-6xl font-bold">WHAT WE'VE BUILT</h2>

        <a
          href="/Kaleb"
          class="bg-purple-600 px-6 py-2 rounded text-lg font-semibold hover:bg-purple-700 transition"
        >
          Explore All Projects
        </a>
      </div>

      <div class="h-px bg-white mt-4 w-full"></div>
    </div>

    <div class="relative flex justify-center items-center">
      <button
        @click="prevCard"
        class="absolute left-4 z-20 bg-purple-600 px-4 py-2 rounded hover:bg-purple-700 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-5 h-5 md:w-6 md:h-6 text-white"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 19l-7-7 7-7"
          ></path>
        </svg>
      </button>

      <div
        ref="scrollContainer"
        class="flex gap-6 overflow-hidden w-[900px] py-10"
      >
        <div
          v-for="(project, index) in projects"
          :key="index"
          class="min-w-[200px] h-[500px] bg-mode-dark dark:bg-white rounded-xl p-6 flex flex-col flex-shrink-0 transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(147,_51,_234,_0.3)] hover:z-10 cursor-pointer"
        >
          <img
            :src="`/works/${project.img}`"
            class="w-full h-56 object-cover rounded mb-4"
          />

          <div class="flex gap-2 mb-4">
            <span
              v-for="(btn, idx) in project.buttons"
              :key="idx"
              class="bg-purple-600 text-xs px-7 mx-7 py-1 rounded text-white"
            >
              {{ btn }}
            </span>
          </div>

          <h3 class="text-xl font-bold mb-2">
            {{ project.title }}
          </h3>

          <p class="text-gray-300 text-sm mb-4 flex-1">
            {{ project.description }}
          </p>

          <div class="h-px bg-white opacity-40 mb-4"></div>

          <div class="flex justify-between items-center">
            <a href="#" class="text-purple-400 font-semibold hover:underline">
              View Details
            </a>

            <span class="text-purple-400 text-xl"> → </span>
          </div>
        </div>
      </div>

      <button
        @click="nextCard"
        class="absolute right-4 z-20 bg-purple-600 px-4 py-2 rounded hover:bg-purple-700 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-5 h-5 md:w-6 md:h-6 text-white"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 5l7 7-7 7"
          ></path>
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const scrollContainer = ref(null);
let autoPlayInterval = null;

const projects = [
  {
    img: "hey.svg",
    title: "Project Alpha",
    description: "A productivity tracking web app.",
    buttons: ["Live", "Code", "Docs"],
  },
  {
    img: "hahu_primary.svg",
    title: "Project Beta",
    description: "AI powered workout generator.",
    buttons: ["Live", "Code", "Docs"],
  },
  {
    img: "hahu_muya.svg",
    title: "Project Gamma",
    description: "Daily task mobile app.",
    buttons: ["Live", "Code", "Docs"],
  },
  {
    img: "hahu_enterprise.svg",
    title: "Project Delta",
    description: "Team collaboration SaaS.",
    buttons: ["Live", "Code", "Docs"],
  },
  {
    img: "fanos.svg",
    title: "Project Epsilon",
    description: "AI e-commerce platform.",
    buttons: ["Live", "Code", "Docs"],
  },
  {
    img: "emdms.svg",
    title: "Project Zeta",
    description: "Learning management system.",
    buttons: ["Live", "Code", "Docs"],
  },
  {
    img: "bridge.svg",
    title: "Project Theta",
    description: "Freelancer marketplace.",
    buttons: ["Live", "Code", "Docs"],
  },
];

const cardWidth = 500 + 24; // Card width + gap
let currentIndex = 0;

function scrollToIndex(index) {
  if (!scrollContainer.value) return;

  const containerWidth = scrollContainer.value.clientWidth;
  const scrollPosition = index * cardWidth - (containerWidth - cardWidth) / 2;

  scrollContainer.value.scrollTo({
    left: scrollPosition,
    behavior: "smooth",
  });
}

function nextCard() {
  resetTimer();
  currentIndex++;
  if (currentIndex >= projects.length) {
    currentIndex = 0;
  }
  scrollToIndex(currentIndex);
}

function prevCard() {
  resetTimer();
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = projects.length - 1;
  }
  scrollToIndex(currentIndex);
}

// Auto-play logic
function startTimer() {
  autoPlayInterval = setInterval(() => {
    currentIndex++;
    if (currentIndex >= projects.length) {
      currentIndex = 0;
    }
    scrollToIndex(currentIndex);
  }, 5000); // 5 seconds
}

function resetTimer() {
  clearInterval(autoPlayInterval);
  startTimer();
}

onMounted(() => {
  scrollToIndex(currentIndex);
  startTimer();
});

onUnmounted(() => {
  clearInterval(autoPlayInterval);
});
</script>

<style scoped>
/* Optional: Hide scrollbar for cleaner look while maintaining functionality */
div::-webkit-scrollbar {
  display: none;
}
div {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
