import CardDisplay from '../components/home/carddisplay';
import MoreInfoCard from '../components/home/moreinfocard';
import ReviewDisplay from '../components/home/reviewdisplay';

const theme = {
    page: "",
    container: "mx-auto grid max-w-6xl gap-10 px-5 py-6",
}

function HomePage() {
    return (
        <div class={theme.page}>
            <div class={theme.container}>
                <CardDisplay/>
                <ReviewDisplay />
                <MoreInfoCard/>
            </div>
        </div>
    );
}

export default HomePage;
