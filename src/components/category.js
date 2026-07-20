export default function Category() {
  return `
  
<section class="max-w-7xl mx-auto px-6 py-16">

    <div class="grid md:grid-cols-2 gap-8">

        <!-- Card 1 -->

        <div class="bg-green-100 rounded-3xl p-8 flex justify-between items-center">

            <div>

                <h2 class="text-4xl font-bold">

                    House <br>

                    Plants

                </h2>

                <button
                    class="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800">

                    Shop Now

                </button>

            </div>

            <img
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=350"
                class="w-44">

        </div>

        <!-- Card 2 -->

        <div class="bg-yellow-100 rounded-3xl p-8 flex justify-between items-center">

            <div>

                <h2 class="text-4xl font-bold">

                    Pots <br>

                    Plants

                </h2>

                <button
                    class="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800">

                    Shop Now

                </button>

            </div>

            <img
                src="https://images.unsplash.com/photo-1463320726281-696a485928c7?w=350"
                class="w-44">

        </div>

    </div>

</section>

`;
}