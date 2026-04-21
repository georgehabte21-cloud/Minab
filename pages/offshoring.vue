<template>
  <main class="pt-0 h-full w-full overflow-x-hidden">
    <div class="bg-bg-gray dark:bg-bg-primary-dark">
      <section
        class="md:mb-10 lg:mb-40 px-8 lg:px-[50px] xl:px-[105px] pt-10 lg:pt-40 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h1
            class="text-3xl lg:text-5xl font-extrabold mb-10 text-purple-4 dark:text-white"
          >
            Offshoring
          </h1>
          <p
            class="font-semibold text-lg leading-9 text-graytext dark:text-gray-300"
          >
            Minab offers developer hours, offshore dedicated developer capacity,
            and organization IT department outsourcing services to all
            corporations through our well-experienced team. Through our
            <span class="text-primary">six months internship program</span>, we
            train fresh graduates for outsourcing needs, offering dedicated
            on-call developers trained for specific client requirements in
            Europe, the UK, and Canada.
          </p>
        </div>
        <div class="flex justify-center">
          <img
            src="https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/outsourcing_fmyed6.png"
            alt="Outsourcing"
            class="h-auto max-h-[549px] w-full max-w-[549px] object-contain"
          />
        </div>
      </section>

      <div
        class="font-extrabold text-icon text-3xl leading-9 text-center dark:text-white uppercase tracking-widest"
      >
        What we offer?
      </div>

      <div
        class="grid lg:grid-cols-3 items-stretch my-10 gap-6 md:gap-10 md:mx-40 mx-5 pb-20"
      >
        <div
          v-for="(offer, index) in offshoringOffers"
          :key="index"
          class="flex flex-col gap-y-6 p-10 rounded-md bg-white border-b-[1.5px] border-b-icon shadow-md shadow-icon dark:bg-gray-800 dark:border-b-gray-600 transition-transform hover:-translate-y-2 duration-300"
        >
          <div
            class="h-16 w-16 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center p-2"
          >
            <img
              :src="offer.icon"
              class="h-full w-full object-contain"
              :alt="offer.title"
            />
          </div>

          <h2 class="font-medium text-2xl dark:text-white leading-tight">
            {{ offer.title }}
          </h2>

          <p class="text-graytext text-lg dark:text-gray-400 flex-grow">
            {{ offer.description }}
          </p>

          <div class="pt-4">
            <button
              class="text-icon font-bold hover:text-primary-hover transition-colors flex items-center gap-2"
            >
              Book Now
              <span class="text-xl">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
const offshoringOffers = [
  {
    title: "Offshoring software development",
    icon: "/icons/software-outsourcing.png",
    description:
      "Minab provides quality outsourcing software development to offshore clients with very affordable rates and flexibility to fit their implementation needs. Our team has experience working with firms based in Europe, the UK, and Canada.",
  },
  {
    title: "Dedicated developer capacity",
    icon: "/icons/Devloper-Outsourcing.png",
    description:
      "Minab trains and avails capable full-stack software developers well versed with our client's development workflow as well as their co-working tools and communication models for a seamless capacity increase.",
  },
  {
    title: "IT department offshoring",
    icon: "/icons/IT-Support-Outsorcing.png",
    description:
      "Minab offers full-scale IT department outsourcing services for large and medium-scale corporations with a tech infrastructure that requires dedicated technical support with little resource expenditure.",
  },
];
</script>

<style scoped>
/* Branding Constants */
.text-purple-4 {
  color: #1a1a1a;
}
.text-graytext {
  color: #4a5568;
}
.text-icon {
  color: #6366f1; /* Primary Brand Purple */
}
.text-primary {
  color: #6366f1;
}
.border-b-icon {
  border-bottom-color: #6366f1;
}
.bg-bg-gray {
  background-color: #f7f9fc;
}
.shadow-icon {
  --tw-shadow:
    0 10px 15px -3px rgba(99, 102, 241, 0.1),
    0 4px 6px -2px rgba(99, 102, 241, 0.05);
  box-shadow:
    var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000),
    var(--tw-shadow);
}
</style>
