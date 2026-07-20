export default function Products() {
  return `

<section class="max-w-7xl mx-auto px-6 py-16">

    <!-- Heading -->

    <div class="text-center">

        <p class="text-green-600 font-semibold uppercase">
            Our Products
        </p>

        <h2 class="text-5xl font-bold mt-2">
            Featured Products
        </h2>

    </div>

    <!-- Products -->

    <div class="grid md:grid-cols-4 gap-8 mt-12">

        <!-- Product 1 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"
                class="w-full h-72 object-cover">

            <div class="p-5">

                <h3 class="text-xl font-bold">
                    Bonsai Plant
                </h3>

                <p class="text-gray-500 mt-2">
                    Indoor Plant
                </p>

                <div class="flex justify-between items-center mt-5">

                    <span class="text-green-700 font-bold text-xl">

                        $499

                    </span>

                    <button class="bg-green-700 text-white px-4 py-2 rounded-lg">

                        Cart

                    </button>

                </div>

            </div>

        </div>

        <!-- Product 2 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
                src="https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400"
                class="w-full h-72 object-cover">

            <div class="p-5">

                <h3 class="text-xl font-bold">
                    Aloe Vera
                </h3>

                <p class="text-gray-500 mt-2">
                    Medicinal Plant
                </p>

                <div class="flex justify-between items-center mt-5">

                    <span class="text-green-700 font-bold text-xl">

                        $699

                    </span>

                    <button class="bg-green-700 text-white px-4 py-2 rounded-lg">

                        Cart

                    </button>

                </div>

            </div>

        </div>

        <!-- Product 3 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
                class="w-full h-72 object-cover">

            <div class="p-5">

                <h3 class="text-xl font-bold">
                    Snake Plant
                </h3>

                <p class="text-gray-500 mt-2">
                    Air Purifier
                </p>

                <div class="flex justify-between items-center mt-5">

                    <span class="text-green-700 font-bold text-xl">

                        $899

                    </span>

                    <button class="bg-green-700 text-white px-4 py-2 rounded-lg">

                        Cart

                    </button>

                </div>

            </div>

        </div>

        <!-- Product 4 -->

        <div class="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">

            <img
                src="https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400"
                class="w-full h-72 object-cover">

            <div class="p-5">

                <h3 class="text-xl font-bold">
                    Cactus
                </h3>

                <p class="text-gray-500 mt-2">
                    Decorative Plant
                </p>

                <div class="flex justify-between items-center mt-5">

                    <span class="text-green-700 font-bold text-xl">

                        $599

                    </span>

                    <button class="bg-green-700 text-white px-4 py-2 rounded-lg">

                        Cart

                    </button>

                </div>

            </div>

        </div>

    </div>

</section>

`;
}