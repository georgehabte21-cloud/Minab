<template>
  <section id="Services">
    <main
      class="bg-mode-dark dark:bg-white min-h-screen flex flex-col items-center px-6 lg:px-16 pt-16"
    >
      <!-- Heading -->
      <h1
        id="services"
        class="text-lg md:text-xl font-bold text-white dark:text-purple-800 mb-6 text-center uppercase mt-4 scroll-mt-32"
      >
        Services
      </h1>

      <!-- Preformatted Text -->
      <pre
        class="text-white dark:text-black text-3xl md:text-4xl font-bold leading-relaxed whitespace-pre-wrap font-sans mb-12 text-center"
      >
Minab helps clients solve business
  problems with technology
</pre
      >

      <!-- Cards Grid -->
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-1.5 gap-y-8 justify-center w-full max-w-[1200px]"
      >
        <!-- Card 1 (shift slightly right) -->
        <a href="/serivefirst" class="flex justify-center">
          <div
            class="w-72 min-h-[32rem] flex flex-col gap-6 items-center border-2 border-gray-700 rounded-lg p-6 hover:border-purple-400 transition-all duration-400 ease-out bg-mode-dark dark:bg-white lg:translate-x-6"
          >
            <div
              class="flex justify-center items-center w-20 h-20 bg-purple-700 rounded-lg"
            >
              <img
                src="public/service/consult.png"
                alt="Technology Consultancy"
                class="w-12 h-12 object-contain"
              />
            </div>
            <h1
              class="font-body font-bold text-lg 2xl:text-xl text-white dark:text-black text-center"
            >
              Technology Consultancy
            </h1>
            <p
              class="text-center font-semibold text-sm lg:text-base xl:text-lg text-gray-400 break-words"
            >
              Minab offers technical consultancy services to both local and
              international organizations in three primary areas, data
              collection and analysis, process automation, and standard
              operation procedure designs.
            </p>
          </div>
        </a>

        <!-- Card 2 (center, no shift) -->
        <a href="/Softdev" class="flex justify-center">
          <div
            class="w-72 min-h-[32rem] flex flex-col gap-6 items-center border-2 border-gray-700 rounded-lg p-6 hover:border-purple-400 transition-all duration-400 ease-out bg-bg-mode-dark dark:bg-white"
          >
            <div
              class="flex justify-center items-center w-20 h-20 bg-purple-700 rounded-lg"
            >
              <img
                src="public/service/coding.png"
                alt="Software Development"
                class="w-12 h-12 object-contain"
              />
            </div>
            <h1
              class="font-body font-bold text-lg 2xl:text-xl text-white dark:text-black text-center"
            >
              Software Development
            </h1>
            <p
              class="text-center font-semibold text-sm lg:text-base xl:text-lg text-gray-400 break-words"
            >
              Minab is a reputable firm in delivering various types of software
              development services based on both linear and dynamic
              specifications from our clients, following all industry standards
              and procedures.
            </p>
          </div>
        </a>

        <!-- Card 3 (shift slightly left) -->
        <a href="/offshoring" class="flex justify-center">
          <div
            class="w-72 min-h-[32rem] flex flex-col gap-6 items-center border-2 border-gray-700 rounded-lg p-6 hover:border-purple-400 transition-all duration-400 ease-out bg-mode-dark dark:bg-white lg:-translate-x-6"
          >
            <div
              class="flex justify-center items-center w-20 h-20 bg-purple-700 rounded-lg"
            >
              <img
                src="public/service/outsource.png"
                alt="Offshoring"
                class="w-12 h-12 object-contain"
              />
            </div>
            <h1
              class="font-body font-bold text-lg 2xl:text-xl text-white dark:text-black text-center"
            >
              Offshoring
            </h1>
            <p
              class="text-center font-semibold text-sm lg:text-base xl:text-lg text-gray-400 break-words"
            >
              Minab offers developer hours, offshore dedicated developer
              capacity, and organization IT department outsourcing services to
              all corporations through our well-experienced team in the sector
              of operation.
            </p>
          </div>
        </a>
      </div>
    </main>
  </section>
</template>
