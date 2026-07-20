export default function Shop(){

return`

<section class="py-16 bg-gray-50">

<div class="max-w-7xl mx-auto px-6">

<h1 class="text-5xl text-center font-bold">

Shop

</h1>

<div class="grid md:grid-cols-3 gap-8 mt-16">

${product("Snake Plant","$499")}
${product("Bonsai","$899")}
${product("Aloe Vera","$699")}
${product("Money Plant","$399")}
${product("Cactus","$599")}
${product("Peace Lily","$799")}

</div>

</div>

</section>

`;

}

function product(name,price){

return`

<div class="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl">

<div class="text-7xl">

🪴

</div>

<h2 class="text-2xl font-bold mt-5">

${name}

</h2>

<p class="text-green-700 font-bold mt-3">

${price}

</p>

<button class="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg">

Buy Now

</button>

</div>

`;

}