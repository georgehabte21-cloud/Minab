<template>
  <main class="pt-0 h-full w-full overflow-x-hidden">
    <div class="w-full h-full pt-20 2xl:px-40 xl:px-20 lg:px-10 px-5 pb-28">
      <div class="grid grid-cols-12 max-w-7xl mx-auto gap-x-10 w-full">
        <div class="md:col-span-3 col-span-12">
          <div class="flex lg:justify-center justify-start">
            <div class="w-full">
              <img
                :src="member.image"
                :alt="member.name"
                class="object-cover md:flex hidden rounded-xl w-full shadow-lg"
              />
              <div class="md:flex hidden mt-6 justify-center gap-x-5">
                <NuxtLink
                  v-for="social in member.socials"
                  :key="social.platform"
                  :to="social.link"
                  target="_blank"
                >
                  <img
                    :src="social.icon"
                    :alt="social.platform"
                    class="w-6 h-6 hover:scale-110 transition-transform"
                  />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <div class="md:col-span-8 col-span-12 overflow-y-auto">
          <div class="flex md:gap-x-0 gap-x-4">
            <div class="flex flex-col md:hidden shrink-0">
              <img
                :src="member.image"
                class="h-40 w-32 object-cover rounded-md shadow-md"
                alt="profile"
              />
              <div class="flex mt-4 justify-center gap-x-3">
                <NuxtLink
                  v-for="social in member.socials"
                  :key="social.platform"
                  :to="social.link"
                  target="_blank"
                >
                  <img
                    :src="social.icon"
                    :alt="social.platform"
                    class="w-5 h-5"
                  />
                </NuxtLink>
              </div>
            </div>

            <div class="pt-3">
              <h1
                class="uppercase font-bold 2xl:text-5xl xl:text-4xl lg:text-3xl md:text-xl text-2xl text-primary-dark dark:text-white leading-tight"
              >
                {{ member.name }}
              </h1>
              <div
                class="text-xl md:text-lg text-primary-hover font-medium mt-1"
              >
                {{ member.role }}
              </div>

              <div class="pt-5 space-y-4">
                <div
                  class="flex gap-2 font-semibold items-center text-secondary-8 dark:text-white"
                >
                  <Icon name="heroicons:envelope" class="w-5 h-5" />
                  <span class="lg:text-lg text-sm">{{ member.email }}</span>
                </div>

                <div>
                  <div
                    class="font-bold dark:text-white mt-6 text-sm uppercase tracking-wider"
                  >
                    Share Profile
                  </div>
                  <div class="flex gap-3 mt-2">
                    <NuxtLink
                      v-for="share in shareLinks"
                      :key="share.name"
                      :to="share.url"
                      target="_blank"
                      class="hover:opacity-80 transition-opacity"
                    >
                      <img
                        class="h-8 w-8"
                        :src="share.icon"
                        :alt="share.name"
                      />
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            class="font-medium lg:text-lg text-sm text-secondary-8 pt-8 2xl:w-10/12 md:w-11/12 leading-relaxed"
          >
            {{ member.bio }}
          </div>

          <div class="w-full pt-10">
            <h2
              class="font-bold 2xl:text-3xl xl:text-2xl text-xl text-primary-dark pt-10 dark:text-white border-b-2 border-primary-hover w-max pb-2"
            >
              Projects
            </h2>

            <div class="pt-10 space-y-2">
              <div
                v-for="(project, index) in member.projects"
                :key="index"
                class="grid grid-cols-12 gap-x-5 border-b border-gray-200 dark:border-gray-700 md:py-10 py-7 group"
              >
                <div class="md:col-span-3 col-span-12 mb-4 md:mb-0">
                  <div
                    class="w-32 h-32 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg p-2"
                  >
                    <img
                      :src="project.logo"
                      :alt="project.title"
                      class="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all"
                    />
                  </div>
                </div>
                <div class="md:col-span-9 col-span-12">
                  <h3
                    class="font-bold lg:text-xl text-lg text-minab-gray dark:text-white"
                  >
                    {{ project.title }}
                  </h3>
                  <p
                    class="text-secondary-8 text-base lg:text-lg pt-4 md:w-10/12 leading-relaxed"
                  >
                    {{ project.description }}
                  </p>
                  <div class="pt-6">
                    <NuxtLink
                      to="/project"
                      class="text-primary-hover font-bold hover:underline flex items-center gap-1"
                    >
                      View details
                      <Icon name="heroicons:arrow-right" class="w-4 h-4" />
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
const member = {
  name: "Kaleab Mezgebu",
  role: "Co-Founder and CEO",
  email: "kaleab.mezgebu@hahu.jobs",
  image:
    "https://res.cloudinary.com/dtlezwrzm/image/upload/f_webp,q_auto:best,e_sharpen:100/Kaleab_Mezgeb_Option_2_wguk8v.png",
  bio: "A system analyst and solutions architect with active involvement in system designs, incepting real-world application of service components, and managing stakeholder communications. Kaleab leads the entirety of MinabTech operations.",
  socials: [
    { platform: "twitter", icon: "/icons/twitter-purple.svg", link: "#" },
    { platform: "linkedin", icon: "/icons/linkedin-purple.svg", link: "#" },
    { platform: "web", icon: "/icons/web-purple.svg", link: "#" },
  ],
  projects: [
    {
      title: "National Recruitment Platform",
      description:
        "Processing of local and overseas workers data and job matching, implemented for Jobs Creation Commission, funded by SIDA.",
      logo: "/images/partners/jcc.png",
    },
    {
      title: "HaHuJobs for Industry Parks",
      description:
        "Labour Management Information System implemented in 8 industry parks across Ethiopia in collaboration with EIC, funded by MasterCard Foundation.",
      logo: "/images/partners/hahu_box_logo.png",
    },
    {
      title: "HaHuJobs Jobs Ecosystem",
      description:
        "A job platform with 150,000+ users, features include a job aggregator, enterprise HRMS services, data visualization, and more.",
      logo: "/images/partners/hahu_logo.png",
    },
  ],
};

const shareLinks = [
  { name: "facebook", icon: "/icons/facebook.svg", url: "#" },
  { name: "twitter", icon: "/icons/twitter.svg", url: "#" },
  { name: "telegram", icon: "/icons/telegram.svg", url: "#" },
];
</script>

<style scoped>
.text-primary-dark {
  color: #1a202c;
}
.text-primary-hover {
  color: #6366f1;
}
.text-secondary-8 {
  color: #718096;
}
.text-minab-gray {
  color: #2d3748;
}
.bg-primary-hover {
  background-color: #6366f1;
}
</style>
