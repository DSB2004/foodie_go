import Hero from "@/components/home/hero";
import Cuisine from "@/components/home/cuisine";
import NearMe from "@/components/home/nearme";
import Footer from "@/components/home/footer";
import GetStarted from "@/components/home/getStarted";
import { PopularNearMeStore } from "@/store/restaurant/popular.store";
import { Navbar } from "@/components/Navbar";
const Home = () => {
  return (
    <PopularNearMeStore>
      <Navbar />
      <Hero></Hero>
      <Cuisine></Cuisine>
      <NearMe></NearMe>
      <GetStarted></GetStarted>
      <Footer></Footer>
    </PopularNearMeStore>
  );
};

export default Home;
