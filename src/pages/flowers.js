export default function Flowers() {
  return `
<section class="bg-gray-50 py-16">

<div class="max-w-7xl mx-auto px-6">

<h1 class="text-5xl font-bold text-center">
Our Flowers
</h1>

<p class="text-center text-gray-500 mt-3">
Fresh flowers for every occasion
</p>

<div class="grid md:grid-cols-4 gap-8 mt-14">

${flowerCard("Rose","$299","🌹")}
${flowerCard("Tulip","$399","🌷")}
${flowerCard("Sunflower","$249","🌻")}
${flowerCard("Lily","$499","🌼")}

</div>

</div>

</section>
`;
}

function flowerCard(name,price,emoji){

return `

<div class="bg-white rounded-xl shadow p-6 text-center hover:shadow-xl duration-300">

<div class="text-7xl">
${emoji}
</div>

<h2 class="text-2xl font-bold mt-5">
${name}
</h2>

<p class="text-green-700 font-bold mt-3">
${price}
</p>

<button class="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg">
Add To Cart
</button>

</div>

`;

}