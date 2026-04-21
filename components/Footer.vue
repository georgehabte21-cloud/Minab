<template>
  <footer class="bg-mode-dark dark:bg-primary-lite-3 text-center py-10">
    <!-- First Row: Navigation Links -->
    <nav class="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-6 sm:gap-x-6">
      <NuxtLink
        to="#About"
        class="text-white hover:text-white no-underline transition-colors"
        >About</NuxtLink
      >
      <NuxtLink
        to="#Services"
        class="text-white hover:text-white no-underline transition-colors"
        >Services</NuxtLink
      >
      <NuxtLink
        to="#Projects"
        class="text-white hover:text-white no-underline transition-colors"
        >Projects</NuxtLink
      >
      <NuxtLink
        to="#Partners"
        class="text-white hover:text-white no-underline transition-colors"
        >Partners</NuxtLink
      >
      <NuxtLink
        to="/Softdev"
        class="text-white hover:text-white no-underline transition-colors"
        >Security Policy</NuxtLink
      >
    </nav>
    

    <!-- Second Row: Image Links -->
    <div class="flex flex-wrap justify-center gap-4 mb-6">
      <a
        href="https://x.com/minabplc?t=hDNwc6oi9Mpx1ZTFGsA_DA&s=09"
        target="_blank"
        class="hover:scale-110 transition-transform duration-200"
      >
        <img src="public/icons/x.svg" alt="Icon 1" class="h-10 w-auto" />
      </a>
      <a
        href="https://web.facebook.com/minabitsolutions?_rdc=1&_rdr#"
        target="_blank"
        class="hover:scale-110 transition-transform duration-200"
      >
        <img src="public/icons/face.svg" alt="Icon 2" class="h-10 w-auto" />
      </a>
      <a
        href="linkedin.com/authwall?trk=bf&trkInfo=AQFzOJzU4Rwv2AAAAZv728JQGrWhixoMWhB7AgkYVZpXQHQIDyofodi0FzSXWZag5tr_4F5csMyWxORY5Pm6rKoUZAQMiEmfr0G5u3lxAWHqH-4HvdEb-JZKKxljOgqpK1OjDx0=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fminab-it-solutions-plc%2Fabout%2F"
        target="_blank"
        class="hover:scale-110 transition-transform duration-200"
      >
        <img
          src="public/icons/linkedin-purple.svg"
          alt="Icon 3"
          class="h-10 w-auto"
        />
      </a>
    </div>

    <!-- Third Row: Paragraph -->
    <p class="text-sm no-underline">
      &copy; 2022 Minab IT Solutions. All rights reserved.
    </p>
  </footer>
</template>
