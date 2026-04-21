<template>
  <div class="min-h-screen flex flex-col">
    <!-- ================= HEADER ================= -->
    <header class="bg-white shadow-md sticky top-0 z-50">
      <div
        class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
      >
        <!-- LEFT: Logo -->
        <a href="/" class="flex items-center">
          <img
            class="h-10 object-contain"
            src="/images/logo-dark-large.svg"
            alt="minab"
          />
        </a>

        <!-- RIGHT: Navigation Links -->
        <nav class="hidden lg:flex items-center gap-8 font-medium">
          <a href="/" class="hover:text-primary transition">Home</a>
          <a href="/#about" class="hover:text-primary transition">About</a>
          <a href="/#services" class="hover:text-primary transition"
            >Services</a
          >
          <a href="/#teams" class="hover:text-primary transition">Teams</a>
          <a href="/#projects" class="hover:text-primary transition"
            >Projects</a
          >
          <a href="/#products" class="hover:text-primary transition"
            >Products</a
          >
          <a href="/#partners" class="hover:text-primary transition"
            >Partners</a
          >
          <a href="/#contact" class="hover:text-primary transition">Contact</a>
        </nav>
      </div>
    </header>

    <!-- ================= PAGE CONTENT ================= -->
    <main class="flex-1 w-full max-w-7xl mx-auto px-6 py-10">
      <slot />
    </main>

    <!-- ================= FOOTER ================= -->
    <footer class="bg-gray-900 text-white py-6 mt-auto">
      <div class="max-w-7xl mx-auto px-6 text-center text-sm">
        © {{ new Date().getFullYear() }} Minab. All rights reserved.
      </div>
    </footer>
  </div>
</template>
