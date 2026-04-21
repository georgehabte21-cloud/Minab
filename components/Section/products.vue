<template>
  <section id="Products">
    <main class="bg-black dark:bg-white min-h-screen py-16 px-6">
      <div class="max-w-7xl mx-auto w-full">
        <!-- Headings Row -->
        <div
          class="w-full flex flex-col sm:flex-row sm:items-center gap-5 justify-between pb-5 border-b border-gray-500"
        >
          <div class="flex flex-col gap-1">
            <h2 class="uppercase font-bold text-white text-xl md:text-2xl">
              OUR PRODUCTS
            </h2>
            <h1
              class="uppercase font-extrabold text-white text-4xl lg:text-6xl"
            >
              Our Solutions, Built for Impact
            </h1>
          </div>
          <div class="flex-1 h-1 bg-white rounded"></div>
        </div>

        <!-- Cards Grid -->
        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- PRODUCT CARD 1 -->
          <div
            class="group w-full cursor-pointer border border-gray-300 flex flex-col bg-mode-dark dark:bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-out hover:border-primary hover:shadow-lg hover:shadow-purple-400/50"
            style="height: 40rem"
          >
            <!-- IMAGE -->
            <div class="w-full h-96 overflow-hidden">
              <img
                src="public/produts/muya_lms.png"
                alt="MINAB LMS"
                class="w-full h-full object-cover"
              />
            </div>

            <!-- BOTTOM CONTENT -->
            <div class="flex flex-col p-5 flex-1">
              <p class="text-gray-400 dark:text-black text-base mb-3">
                MINAB LMS is a cloud-based Learning Management System developed
                by HaHuJobs in collaboration with Global Affairs Canada, The
                Barrett Family Foundation, and Humber Polytechnic. Designed to
                be scalable, accessible, and impactful.
              </p>

              <!-- Anchor always at bottom -->
              <a
                href="/offshoring"
                class="mt-auto flex items-center gap-1 text-sm border-b-2 border-purple-500 w-fit text-gray-400 dark:text-black"
              >
                VIEW PRODUCT
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="w-5 h-5 -rotate-45 dark:text-purple-800"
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

          <!-- PRODUCT CARD 2 -->
          <div
            class="group w-full cursor-pointer border border-gray-300 flex flex-col bg-mode-dark dark:bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-out hover:border-primary hover:shadow-lg hover:shadow-purple-400/50"
            style="height: 40rem"
          >
            <div class="w-full h-96 overflow-hidden">
              <img
                src="public/produts/data_management.png"
                alt="Data Management"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex flex-col p-5 flex-1">
              <p class="text-gray-400 dark:text-black text-base mb-3">
                A digital platform that automates project Monitoring,
                Evaluation, Accountability, and Learning (MEAL). It uses
                standardized procedures to log activities and supports
                multi-level data collection.
              </p>
              <a
                href="/offshoring"
                class="mt-auto flex items-center gap-1 text-sm border-b-2 border-purple-500 w-fit text-gray-400 dark:text-black"
              >
                VIEW PRODUCT
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="w-5 h-5 -rotate-45 dark:text-purple-800"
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

          <!-- PRODUCT CARD 3 -->
          <div
            class="group w-full cursor-pointer border border-gray-300 flex flex-col bg-mode-dark dark:bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-out hover:border-primary hover:shadow-lg hover:shadow-purple-400/50"
            style="height: 40rem"
          >
            <div class="w-full h-96 overflow-hidden">
              <img
                src="public/produts/building_management.png"
                alt="Building Management"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex flex-col p-5 flex-1">
              <p class="text-gray-400 dark:text-black text-base mb-3">
                Minab BMS is a system designed to simplify rental property
                management across multiple buildings. It automates key
                activities and tracks expenses vs. income per structure
                efficiently.
              </p>
              <a
                href="/serivefirst"
                class="mt-auto flex items-center gap-1 text-sm border-b-2 border-purple-500 w-fit text-gray-400 dark:text-black"
              >
                VIEW PRODUCT
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="w-5 h-5 -rotate-45 dark:text-purple-800"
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

          <!-- PRODUCT CARD 4 -->
          <div
            class="group w-full cursor-pointer border border-gray-300 flex flex-col bg-mode-dark dark:bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-out hover:border-primary hover:shadow-lg hover:shadow-purple-400/50"
            style="height: 40rem"
          >
            <div class="w-full h-96 overflow-hidden">
              <img
                src="public/produts/hahu_jobs.png"
                alt="HaHu Jobs"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex flex-col p-5 flex-1">
              <p
                class="text-gray-400 dark:text-black dark:text-gray-20 text-base mb-3"
              >
                HaHuJobs is a cloud-based platform that connects job seekers
                across Ethiopian cities and industrial parks. It captures
                structured labor market data through modular web applications.
              </p>
              <a
                href="/Softdev"
                class="mt-auto flex items-center gap-1 text-sm border-b-2 border-purple-500 w-fit text-gray-400 dark:text-black"
              >
                VIEW PRODUCT
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="w-5 h-5 -rotate-45 dark:text-purple-800"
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
        </div>
      </div>
    </main>
  </section>
</template>
