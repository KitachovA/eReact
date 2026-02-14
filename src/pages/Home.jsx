import Hero from '../components/Hero';
import LatestCollection from '../components/LatestCollection';
import BestSeller from '../components/BestSeller';
import OurPolice from '../components/OurPolice';
import NewsletterBox from '../components/NewsletterBox';

const Home = () => {
    return (
        <div>
            <Hero />
            <LatestCollection />
            <BestSeller />
            <OurPolice />
            <NewsletterBox />
        </div>
    )
}

export default Home
