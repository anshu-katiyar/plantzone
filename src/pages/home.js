import Hero from "../components/hero";
import Category from "../components/category";
import Products from "../components/products";
import Offer from "../components/offer";
import Blog from "../components/blog";
import Newsletter from "../components/newsletter";
import Footer from "../components/footer";

export default function Home() {

return `

${Hero()}

${Category()}

${Products()}

${Offer()}

${Blog()}

${Newsletter()}

${Footer()}

`;

}