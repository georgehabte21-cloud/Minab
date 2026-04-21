<template>
  <section
    class="relative bg-[url('/images/minab_bg.webp')] bg-cover bg-center bg-no-repeat brightness-125 min-h-screen flex items-center justify-center lg:justify-start"
  >
    <!-- Overlay for dark effect -->
    <div class="absolute inset-0 bg-black bg-opacity-40"></div>

    <!-- Image -->
    <img
      src="public/images/logo-dark-large.svg"
      alt="Logo"
      class="absolute w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] object-contain brightness-125 top-12 lg:top-12 left-1/2 transform -translate-x-1/2 lg:translate-x-0 lg:left-8"
    />

    <!-- Content wrapper -->
    <div
      class="relative z-30 flex flex-col items-center text-center space-y-4 px-4 sm:px-6 lg:px-20 pt-[28rem] lg:pt-96 lg:items-start lg:text-left"
    >
      <!-- First line heading -->
      <h1
        class="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white leading-tight"
      >
        From the cloud to clients,
      </h1>

      <!-- Second line paragraph with highlighted 'answers' -->
      <p
        class="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-white leading-tight"
      >
        we have all the
        <span class="bg-white text-purple-600 px-1 rounded">answers</span>
      </p>

      <!-- Let's discuss button -->
      <a
        href="#Contact"
        class="inline-flex items-center bg-purple-700 text-white px-6 py-2 md:py-2.5 rounded-lg mt-4 gap-x-2 hover:scale-105 transition-transform duration-200"
      >
        <span class="font-medium md:text-xl text-sm">Let's discuss</span>
        <img
          src="data:image/svg+xml,%3csvg%20width='20'%20height='18'%20viewBox='0%200%2020%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6%209H6.01M10%209H10.01M14%209H14.01M19%209C19%2013.4183%2014.9706%2017%2010%2017C8.46073%2017%207.01172%2016.6565%205.74467%2016.0511L1%2017L2.39499%2013.28C1.51156%2012.0423%201%2010.5743%201%209C1%204.58172%205.02944%201%2010%201C14.9706%201%2019%204.58172%2019%209Z'%20stroke='white'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
          class="w-5 h-5"
          alt="msg"
        />
      </a>
    </div>
  </section>
  <SectionAbout />
  <SectionServices />
  <hr class="" />
  <SectionTeams />
  <SectionProjects />
  <SectionPartners />
  <SectionProducts />
  <SectionContact />
  <hr class="w-2" />
</template>
