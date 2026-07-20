export default function Navbar() {
  return `
<header class="shadow-md">

  <!-- Top Bar -->

  <div class="bg-green-700 text-white">

    <div class="max-w-7xl mx-auto flex justify-between items-center px-6 py-2 text-sm">

      <p>🌿 Welcome to PlantZone</p>

      <p>Call Us : +91 9876543210</p>

    </div>

  </div>

  <!-- Main Navbar -->

  <nav class="max-w-7xl mx-auto flex items-center justify-between py-5 px-6">

    <!-- Logo -->

    <div class="text-3xl font-bold text-green-700">

      PlantZone

    </div>

    <!-- Menu -->

 <ul class="flex gap-8 font-medium">

<li><a href="#" data-page="home">Home</a></li>

<li><a href="#" data-page="plants">Plants</a></li>

<li><a href="#" data-page="flowers">Flowers</a></li>

<li><a href="#" data-page="blog">Blog</a></li>

<li><a href="#" data-page="shop">Shop</a></li>

</ul>

    <!-- Icons -->

    <div class="flex gap-5 text-xl">

      <span>🔍</span>

      <span>👤</span>

      <span>🛒</span>

    </div>

  </nav>

</header>
`;
}