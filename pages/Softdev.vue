<template>
  <main class="pt-0 h-full w-full overflow-x-hidden">
    <div class="bg-bg-gray dark:bg-bg-primary-dark">
      <section
        class="2xl:mb-60 md:mb-10 lg:mb-40 px-8 lg:px-[50px] xl:px-[105px] pt-10 lg:pt-40 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h1
            class="text-3xl lg:text-5xl font-extrabold mb-10 text-purple-4 dark:text-white"
          >
            Software Development
          </h1>
          <p
            class="font-semibold text-lg leading-9 text-graytext dark:text-gray-300"
          >
            Minab is a reputable firm in delivering various types of software
            development services based on both linear as well as dynamic
            specifications from our clients following all the industry standards
            and procedures. Our team has extensive experience in large-scale
            service cloud platforms that involve multi-stakeholders both in the
            development and operation period. We also offer initiation, upgrade,
            and modification of existing platforms following guidelines from our
            clients or ones proposed by us.
          </p>
        </div>
        <div class="flex justify-center">
          <img
            src="https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/software-development_ebjxnz.png"
            alt="Software Development"
            class="h-[549px] w-[549px] object-contain"
          />
        </div>
      </section>

      <div
        class="text-center xl:grid xl:grid-cols-12 -mb-5 items-center px-8 lg:px-[50px] xl:px-[105px]"
      >
        <div
          class="hidden xl:block h-0.5 bg-icon dark:bg-white xl:col-span-5"
        ></div>
        <div
          class="xl:col-span-2 font-extrabold text-icon dark:text-white text-3xl leading-9 text-center uppercase tracking-wide"
        >
          What we offer?
        </div>
        <div
          class="hidden xl:block h-0.5 bg-icon dark:bg-white xl:col-span-5"
        ></div>
      </div>

      <div
        class="grid md:grid-cols-3 items-stretch pt-10 bg-white border-b-[1.5px] border-b-icon shadow-md shadow-icon mb-20 dark:bg-gray-800 dark:border-b-gray-600"
      >
        <div
          v-for="(offer, index) in offers"
          :key="index"
          class="grid gap-y-8 px-10 lg:px-20 py-20 border-b border-b-primary lg:border-b-0 lg:border-r last:border-r-0 dark:border-gray-700"
        >
          <div class="text-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="h-16 w-16"
            >
              <path
                v-if="offer.icon === 'cloud'"
                d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z"
              />
              <path
                v-else-if="offer.icon === 'code'"
                fill-rule="evenodd"
                d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
              <path
                v-else
                d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"
              />
            </svg>
          </div>

          <div class="font-medium text-2xl dark:text-white">
            {{ offer.title }}
          </div>
          <p class="text-graytext text-lg dark:text-gray-400">
            {{ offer.description }}
          </p>
          <div>
            <button class="text-icon font-bold hover:underline transition-all">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
const offers = [
  {
    title: "Cloud platforms",
    icon: "cloud",
    description:
      "Minab provides large-scale cloud-based software solutions based on requirements of our clients, we have extensive experience in modern-day microservice architecture and event-driven programming.",
  },
  {
    title: "Integration or upgrade",
    icon: "code",
    description:
      "We offer existing systems integration and overall upgrade for organizations that require modernizing or updating their existing systems in place. We are experienced in system to system integration.",
  },
  {
    title: "Enterprise solutions",
    icon: "enterprise",
    description:
      "Minabs software development team has a long-standing experience in developing and delivering common enterprise solutions like human resource, stock, sales, and CRM platforms.",
  },
];
</script>

<style scoped>
/* Specific color tokens from your design */
.text-purple-4 {
  color: #2d3748; /* Dark text for headings */
}

.text-graytext {
  color: #4a5568; /* Standard body text */
}

.text-icon {
  color: #6366f1; /* Indigo/Purple icon color */
}

.bg-icon {
  background-color: #6366f1;
}

.border-b-icon {
  border-bottom-color: #6366f1;
}

.shadow-icon {
  --tw-shadow-color: rgba(99, 102, 241, 0.2);
  --tw-shadow:
    0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -1px var(--tw-shadow-color);
}

.bg-bg-gray {
  background-color: #f7f9fc;
}
</style>
