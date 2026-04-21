<template>
  <main class="pt-0 h-full w-full overflow-x-hidden">
    <div class="bg-mode-dark dark:bg-white">
      <section
        class="2xl:pb-20 md:mb-10 lg:mb-40 2xl:mb-0 px-8 lg:px-[50px] xl:px-[105px] pt-10 lg:pt-40 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h1
            class="text-3xl lg:text-5xl font-extrabold mb-10 text-purple-4 dark:text-white bg-white"
          >
            Technology Consultancy
          </h1>
          <p
            class="font-semibold text-lg leading-9 text-graytext dark:text-gray-400"
          >
            Minab offers technical consultancy services to both local and
            international organizations in three primary areas:
            <span class="text-primary">data collection and analysis</span>,
            <span class="text-primary">process automation</span>, and
            <span class="text-primary"
              >standard operation procedure designs</span
            >. With extensive experience in all categories of services we
            deliver, we offer our clients a holistic approach to data collection
            visualization in context-relevant models. We also offer process
            automation and digitization models for scaling organizations looking
            to automate their business operations.
          </p>
        </div>
        <div class="flex justify-center">
          <img
            src="https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/consult-minab_yjygfy.png"
            alt="Consultancy"
            class="h-auto max-h-[549px] w-full max-w-[549px] object-contain"
          />
        </div>
      </section>

      <div class="space-y-20">
        <section
          v-for="(service, index) in services"
          :key="index"
          class="grid md:grid-cols-2 items-center px-8 lg:px-20 2xl:px-60 pb-20"
        >
          <div
            :class="[
              'hidden md:flex items-center justify-center',
              index % 2 === 0 ? 'md:order-first' : 'md:order-last',
            ]"
          >
            <img
              :src="service.image"
              :alt="service.title"
              class="h-auto rounded-md object-cover"
              :class="service.imgSizeClass"
            />
          </div>

          <div
            :class="[
              'grid gap-y-10',
              index % 2 !== 0 ? 'md:text-right md:pr-10' : 'md:pl-10',
            ]"
          >
            <h2
              class="text-purple-4 font-extrabold text-2xl lg:text-4xl dark:text-white"
            >
              {{ service.title }}
            </h2>
            <p
              class="text-graytext leading-9 text-lg font-semibold dark:text-gray-400"
            >
              {{ service.description }}
            </p>
            <div :class="index % 2 !== 0 ? 'md:flex md:justify-end' : ''">
              <button
                class="px-6 py-3 rounded-md bg-primary hover:bg-opacity-90 text-white font-semibold transition-all active:scale-95"
              >
                {{ service.buttonText }}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
const services = [
  {
    title: "Data collection and visualization",
    description:
      "We have a demonstrable capacity in data processing and analysis using standardized tools. We have a reputation for being a data-driven company with the capacity to properly capture, index, process, visualize and analyze data—a competency we can demonstrate.",
    buttonText: "Let's talk data",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/Data-visualization_kgjj0b.png",
    imgSizeClass: "w-[377px] h-[358px]",
  },
  {
    title: "Automation and digitization models",
    description:
      "Minab offers a well-thought automation model prior to the technical proposal for enterprises with no digital automation experience. This ensures effective implementation of any digital intervention required to increase operational efficiency.",
    buttonText: "Let's talk digital",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/Automation_p3qvsu.png",
    imgSizeClass: "w-[477px] h-[558px]",
  },
  {
    title: "Standard operation procedures",
    description:
      "We consult on standardizing organization operations, especially ones that require multiple process points and generate high volume data. Standard operation procedure consultations are usually coupled with proposed automation and development proposals.",
    buttonText: "Let's talk standards",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/Operations_mxdhsz",
    imgSizeClass: "w-[397px] h-[408px]",
  },
];
</script>

<style scoped>
/* Mapping the specific colors from the Minab brand provided in the HTML */
.text-purple-4 {
  color: #1a1a1a; /* Adjusted based on typical usage, change to specific hex if needed */
}

.text-graytext {
  color: #4a5568;
}

.bg-primary {
  background-color: #6366f1; /* Replace with your specific primary purple/indigo hex */
}

.dark .text-purple-4 {
  color: #ffffff;
}

.bg-bg-gray {
  background-color: #f7f9fc;
}
</style>
