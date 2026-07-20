export default function Blog() {
  return `

<section class="max-w-7xl mx-auto px-6 py-20">

    <!-- Heading -->

    <div class="text-center">

        <p class="text-green-600 uppercase font-semibold">

            Latest Blog

        </p>

        <h2 class="text-5xl font-bold mt-3">

            Our Recent Articles

        </h2>

    </div>

    <!-- Blog Cards -->

    <div class="grid md:grid-cols-3 gap-8 mt-14">

        <!-- Card 1 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
            src="https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600"
            class="w-full h-60 object-cover">

            <div class="p-6">

                <p class="text-green-700 font-semibold">

                    Indoor Plants

                </p>

                <h3 class="text-2xl font-bold mt-3">

                    Best Plants For Your Home

                </h3>

                <p class="text-gray-500 mt-4">

                    Discover beautiful indoor plants that improve air quality and decorate your room.

                </p>

                <button class="mt-6 text-green-700 font-bold">

                    Read More →

                </button>

            </div>

        </div>

        <!-- Card 2 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600"
            class="w-full h-60 object-cover">

            <div class="p-6">

                <p class="text-green-700 font-semibold">

                    Gardening

                </p>

                <h3 class="text-2xl font-bold mt-3">

                    Gardening Tips For Beginners

                </h3>

                <p class="text-gray-500 mt-4">

                    Learn simple gardening techniques to keep your plants healthy.

                </p>

                <button class="mt-6 text-green-700 font-bold">

                    Read More →

                </button>

            </div>

        </div>

        <!-- Card 3 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
            src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"
            class="w-full h-60 object-cover">

            <div class="p-6">

                <p class="text-green-700 font-semibold">

                    Decoration

                </p>

                <h3 class="text-2xl font-bold mt-3">

                    Decorate With Green Plants

                </h3>

                <p class="text-gray-500 mt-4">

                    Give your home a fresh and natural look using decorative plants.

                </p>

                <button class="mt-6 text-green-700 font-bold">

                    Read More →

                </button>

            </div>

        </div>

    </div>

</section>

`;
}