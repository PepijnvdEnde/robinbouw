import CardDisplay from '../components/home/carddisplay';
import MoreInfoCard from '../components/home/moreinfocard';
import Reviews from '../components/home/reviews';

const theme = {
    page: "",
    container: "mx-auto grid max-w-6xl gap-10 px-5 py-6",
}

function HomePage() {
    return (
        <div class={theme.page}>
            <div class={theme.container}>
                <CardDisplay/>
                <Reviews />
                <MoreInfoCard/>
            </div>
        </div>
    );
}

export default HomePage;
