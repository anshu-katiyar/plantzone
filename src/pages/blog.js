export default function Blog() {

return `

<section class="py-16 bg-white">

<div class="max-w-7xl mx-auto px-6">

<h1 class="text-center text-5xl font-bold">
Latest Blogs
</h1>

<div class="grid md:grid-cols-3 gap-8 mt-16">

${blogCard("Indoor Plants","Learn how to grow indoor plants.","🌿")}

${blogCard("Gardening Tips","Simple gardening tricks.","🌱")}

${blogCard("Decoration","Decorate your home with plants.","🪴")}

</div>

</div>

</section>

`;

}

function blogCard(title,desc,emoji){

return`

<div class="bg-white rounded-xl shadow-lg p-8">

<div class="text-6xl">

${emoji}

</div>

<h2 class="text-2xl font-bold mt-5">

${title}

</h2>

<p class="text-gray-500 mt-4">

${desc}

</p>

<button class="mt-6 text-green-700 font-bold">

Read More →

</button>

</div>

`;

}