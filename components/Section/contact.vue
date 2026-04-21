<template>
  <section id="Contact">
    <main class="bg-mode-dark dark:bg-soft-2 text-white min-h-screen">
      <div class="max-w-7xl mx-auto px-6 py-16">
        <section class="mb-16">
          <h1 class="text-4xl font-bold mb-6 dark:text-black">
            Get in Touch
            <span class="text-primary lg:text-4xl">.</span>
          </h1>

          <div class="flex flex-wrap items-center gap-8 mb-4 text-gray-300">
            <div class="flex items-center gap-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="w-6 h-6 text-white dark:text-purple-700"
                aria-hidden="true"
              >
                <path
                  d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"
                ></path>
              </svg>
              <span
                class="text-lg text-white font-body font-semibold dark:text-black"
                >+251-988-00-77-73</span
              >
            </div>
            <div class="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="w-6 h-6 text-white dark:text-purple-800"
                aria-hidden="true"
              >
                <path
                  d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"
                ></path>
              </svg>
              <span
                class="text-lg text-white font-body font-semibold dark:text-black"
                >+251-988-00-77-75</span
              >
            </div>
          </div>

          <div class="flex items-center gap-x-2 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="w-6 h-6 text-white dark:text-purple-800"
              aria-hidden="true"
            >
              <path
                d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"
              ></path>
              <path
                d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"
              ></path>
            </svg>
            <span
              class="text-lg text-white font-body font-semibold dark:text-black"
              >info@minabtech.com</span
            >
          </div>

          <div class="flex items-center gap-x-2 text-gray-400 mb-4 mr-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6 text-white dark:text-purple-800"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M12 0C7.03 0 3 4.03 3 9c0 7.47 9 15 9 15s9-7.53 9-15c0-4.97-4.03-9-9-9zm0 12.8A3.8 3.8 0 1 1 12 5.2a3.8 3.8 0 0 1 0 7.6z"
              ></path>
            </svg>
            <span
              class="text-lg text-white font-body font-semibold dark:text-black"
            >
              Addis Ababa, Ethiopia<br />
              Bole, Behind DH-geda Tower, Afomi Building 3rd floor,<br />
              Addis Ababa
            </span>
          </div>
        </section>

        <section class="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          <div class="w-full flex-1 mb-8 lg:mb-0">
            <div style="height: 350px; width: 100%">
              <LMap
                ref="map"
                :zoom="16"
                :center="[9.019119887838356, 38.75994430345118]"
                :use-global-leaflet="false"
                style="height: 350px"
              >
                <LTileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />

                <LMarker :lat-lng="[8.989595632117497, 38.78657602389392]">
                  <LPopup>
                    <strong>Minab IT Solutions PLC</strong><br />
                    Afomi Building, 3rd Floor<br />
                    Bole, Addis Ababa
                  </LPopup>
                </LMarker>
              </LMap>
            </div>
          </div>

          <div class="w-full flex-1 self-start lg:-mt-64">
            <div
              class="max-w-full lg:max-w-md border border-gray-700 dark:bg-products-b p-6 rounded-xl"
            >
              <h2 class="text-2xl font-bold mb-6 text-center dark:text-black">
                Contact Us
              </h2>

              <form class="space-y-5">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div class="flex flex-col">
                    <label class="text-sm text-white mb-1">Name</label>
                    <input
                      type="text"
                      placeholder="Name"
                      class="p-3 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-black border border-gray-900 focus:outline-none w-full"
                    />
                  </div>

                  <div class="flex flex-col">
                    <label class="text-sm text-white mb-1">Phone</label>
                    <input
                      type="tel"
                      placeholder="Phone"
                      class="p-3 rounded-lg bg-gray-900 dark:bg-white text-white border dark:text-black border-gray-900 focus:outline-none w-full"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div class="flex flex-col">
                    <label class="text-sm text-white mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="Email"
                      class="p-3 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-black border border-gray-900 focus:outline-none w-full"
                    />
                  </div>

                  <div class="flex flex-col">
                    <label class="text-sm text-white mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="Subject"
                      class="p-3 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-black border border-gray-900 focus:outline-none w-full"
                    />
                  </div>
                </div>

                <div class="flex flex-col">
                  <label class="text-sm text-white mb-1">Message</label>
                  <textarea
                    rows="6"
                    placeholder="Message..."
                    class="p-3 rounded-lg bg-gray-900 dark:bg-white text-white border dark:text-black border-gray-900 focus:outline-none resize-y w-full"
                  ></textarea>
                </div>

                <div class="flex justify-end">
                  <button
                    type="submit"
                    class="px-6 py-3 bg-primary text-white font-bold rounded-lg"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </main>
  </section>
</template>
