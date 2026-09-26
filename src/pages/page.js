import Footer from '../components/navigation/footer';
import Navbar from '../components/navigation/navbar';

const theme = {
    page:"flex min-h-screen flex-col",
    body: "flex-1 bg-slate-100"
};

function Page({children}){
    return (
    <div class={theme.page}>
        <Navbar/>
        <div class={theme.body}>
            {children}
        </div>
        <Footer/>
    </div>
    );
}

export default Page;