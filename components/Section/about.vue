<template>
  <section
    id="About"
    class="min-h-screen bg-mode-dark dark:bg-white text-white px-6 sm:px-10 lg:px-20 py-12"
  >
    <div
      class="flex flex-col md:flex-col-reverse lg:flex-row items-start gap-8"
    >
      <!-- Text Content -->
      <div class="flex-1 space-y-6 order-2 lg:order-1">
        <!-- Title -->
        <h1
          class="text-2xl sm:text-3xl md:text-4xl font-semibold text-white dark:text-purple-800"
        >
          WHO WE ARE
        </h1>

        <h2
          class="text-3xl sm:text-4xl md:text-5xl font-bold text-white dark:text-black"
        >
          We have over 10+ years in the Tech Industry
        </h2>

        <!-- UL Items -->
        <div class="flex flex-col gap-5">
          <!-- Item 1 -->
          <ul class="list-none">
            <li class="flex gap-4 items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="w-8 h-8 text-purple-500 shrink-0 mt-1"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-gray-300 text-lg sm:text-xl">
                Founded in 2014 by three friends in Addis Ababa, Minab is a
                growing team of developers, solution designers, and digital
                strategists with a national footprint.
              </span>
            </li>
          </ul>

          <!-- Item 2 -->
          <ul class="list-none">
            <li class="flex gap-4 items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="w-8 h-8 text-purple-500 shrink-0 mt-1"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-gray-300 text-lg sm:text-xl">
                Team of experts including full-stack developers, mobile
                developers, and systems solution designers who turn business
                needs into powerful tech solutions.
              </span>
            </li>
          </ul>

          <!-- Item 3 -->
          <ul class="list-none">
            <li class="flex gap-4 items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="w-8 h-8 text-purple-500 shrink-0 mt-1"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-gray-300 text-lg sm:text-xl">
                Nationwide presence with teams in Addis Ababa, Hawassa, Mekelle,
                Adama, Dire Dawa, Debre Berhan, Bahir Dar, Bulbula, Bure,
                Yirgalem, and Kombolcha.
              </span>
            </li>
          </ul>

          <!-- Item 4 -->
          <ul class="list-none">
            <li class="flex gap-4 items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="w-8 h-8 text-purple-500 shrink-0 mt-1"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-gray-300 text-lg sm:text-xl">
                Trusted by global agencies and African governments for our
                innovation and quality-first execution, with strong commitment
                to international standards through automated, functional, load,
                performance, unit, and security testing.
              </span>
            </li>
          </ul>

          <!-- Read More Link -->
          <a
            href="/Softdev"
            class="flex items-center gap-2 text-purple-500 text-xl sm:text-2xl font-semibold mt-6"
          >
            <span>Read more</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="w-5 h-5"
            >
              <path
                fill-rule="evenodd"
                d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div>

      <!-- Image -->
      <div class="flex-1 flex justify-center lg:justify-end order-1 lg:order-2">
        <img
          src="/images/minab_about_us_q1uhsp.webp"
          alt="About Image"
          class="w-64 sm:w-80 md:w-96 lg:w-[28rem] object-contain"
        />
      </div>
    </div>
  </section>
</template>
