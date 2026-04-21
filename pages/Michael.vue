<template>
  <main
    class="pt-0 h-full w-full overflow-x-hidden bg-white dark:bg-bg-primary-dark"
  >
    <div
      class="w-full h-full pt-10 2xl:px-20 max-w-[1600px] mx-auto md:px-10 px-6"
    >
      <section class="h-full w-full pt-5">
        <h1
          class="text-primary-dark lg:text-4xl text-2xl font-bold flex justify-center dark:text-secondary-navbar"
        >
          Founders
        </h1>
        <div
          class="flex justify-center lg:w-8/12 w-full mx-auto lg:px-20 sm:px-10 px-2 pt-10"
        >
          <p
            class="text-center text-secondary-8 lg:text-lg text-sm font-medium leading-relaxed"
          >
            MinabTech was founded by three ambitious college friends from Addis
            Ababa University in 2014 who saw an opportunity with the lack of
            capacity to serve the Ethiopian technology market demand.
          </p>
        </div>

        <div class="grid grid-cols-12 pt-10 mt-10 gap-y-10 justify-center">
          <div
            v-for="(founder, index) in founders"
            :key="index"
            class="xl:col-span-4 lg:col-span-4 sm:col-span-6 col-span-12 px-5 group"
          >
            <NuxtLink :to="founder.link">
              <div class="flex flex-col items-start">
                <img
                  :src="founder.image"
                  :alt="founder.name"
                  class="object-cover object-top rounded-full h-40 w-40 shadow-lg group-hover:ring-4 ring-primary transition-all duration-300"
                />
                <div
                  class="pt-5 text-primary dark:text-white font-bold lg:text-lg text-md"
                >
                  {{ founder.name }}
                </div>
                <div
                  class="text-primary dark:text-gray-400 font-medium lg:text-lg text-sm"
                >
                  {{ founder.role }}
                </div>
                <p
                  class="text-secondary-8 pt-3 leading-7 lg:text-lg text-sm 2xl:w-10/12 w-full"
                >
                  {{ founder.bio }}
                </p>
                <div class="flex mt-6 gap-3">
                  <img
                    v-for="icon in socialIcons"
                    :key="icon.alt"
                    :src="icon.src"
                    :alt="icon.alt"
                    class="h-6 w-6 grayscale invert hover:invert-0 hover:grayscale-0 cursor-pointer transition-all"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </section>

      <section class="w-full xl:mt-20 lg:mt-16 pt-20">
        <h2
          class="text-primary-dark lg:text-4xl text-2xl font-bold flex justify-center dark:text-secondary-navbar"
        >
          Our team
        </h2>
        <div class="flex justify-center lg:w-8/12 w-full mx-auto pt-10">
          <p
            class="text-center text-secondary-8 lg:text-2xl text-lg font-medium"
          >
            Here are the people behind the magic
          </p>
        </div>

        <div
          class="grid grid-cols-12 justify-center 2xl:px-20 xl:px-10 lg:px-8 px-5 mt-16 pb-16"
        >
          <NuxtLink
            v-for="(member, index) in team"
            :key="index"
            to="/team"
            class="xl:col-span-3 lg:col-span-4 sm:col-span-6 col-span-12 2xl:px-8 lg:px-4 px-2 mb-8"
          >
            <div
              class="bg-primary-lite-2 dark:bg-minab-dark-section rounded-xl px-5 pb-7 pt-5 h-full border border-transparent dark:border-minab-dark-section hover:border-primary transition-all group"
            >
              <div class="flex justify-center">
                <img
                  :src="member.image"
                  class="rounded-full lg:w-28 lg:h-28 w-20 h-20 object-cover object-top group-hover:scale-105 transition-transform"
                />
              </div>
              <div class="text-center">
                <div
                  class="pt-5 text-primary dark:text-white font-bold lg:text-lg text-sm"
                >
                  {{ member.name }}
                </div>
                <div
                  class="text-primary dark:text-primary-hover font-medium lg:text-base text-sm pt-2"
                >
                  {{ member.role }}
                </div>
                <div class="flex mt-6 justify-center gap-3">
                  <img
                    v-for="icon in socialIcons"
                    :key="icon.alt"
                    :src="icon.src"
                    :alt="icon.alt"
                    class="h-5 w-5 grayscale invert group-hover:invert-0 group-hover:grayscale-0 transition-all"
                  />
                </div>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
const socialIcons = [
  { alt: "twitter", src: "/icons/twitter-purple.svg" },
  { alt: "linkedin", src: "/icons/linkedin-purple.svg" },
  { alt: "email", src: "/icons/web-purple.svg" },
];

const founders = [
  {
    name: "Kaleab Mezgebu",
    role: "Co-Founder and CEO",
    link: "/team/1",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/Kaleab_Mezgeb_Option_2_wguk8v.png",
    bio: "A system analyst and solutions architect with active involvement in system designs, incepting real-world application of service components.",
  },
  {
    name: "Michael Sahlu",
    role: "Co-Founder and CTO",
    link: "/team",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/michael_sahelu_uvkezd.png",
    bio: "A full stack developer specializing in front-end implementation and architecture design with over nine years of experience.",
  },
  {
    name: "Bereket Abebe",
    role: "Co-Founder and former COO",
    link: "/team/founder/3",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/w_1000,c_fill,ar_1:1,g_auto,b_rgb:262c35/v1660554695/4B1A0667-Edit_ghiir3.png",
    bio: "Bereket was a senior back-end developer and a founding partner whom we lost in 2018. He managed all technical directions.",
  },
];

const team = [
  {
    name: "Natnael Yared",
    role: "Communication Manager",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/natnael_yared_f8kcex.png",
  },
  {
    name: "Dereje Abishu",
    role: "CFO",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/dereje_fikru_gbll1d.png",
  },
  {
    name: "Mussie Teshome",
    role: "Full Stack Dev",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/mussie_teshome_ukkkpd.png",
  },
  {
    name: "Teklewold Belayneh",
    role: "Full Stack Dev",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/Teklewold_Belayneh_Option_1_asypv8.png",
  },
  {
    name: "Nebil Mohammed",
    role: "UI/UX Designer",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/nebil_mohammed_enghbc.png",
  },
  {
    name: "Edlawit Girma",
    role: "Data Officer",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/edelawit_girma_hdzkza.png",
  },
  {
    name: "Michael Shimels",
    role: "Recruitment Manager",
    image:
      "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/michael_shimeles_eem0sm.png",
  },
];
</script>

<style scoped>
/* Mapping the Custom Color Tokens */
.text-primary-dark {
  color: #1a1a1a;
}
.text-primary {
  color: #6366f1;
}
.text-secondary-8 {
  color: #4a5568;
}
.bg-primary-lite-2 {
  background-color: #f8fafc;
}
.dark .bg-minab-dark-section {
  background-color: #1e293b;
}
.border-primary {
  border-color: #6366f1;
}
</style>
