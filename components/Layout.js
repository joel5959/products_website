import Header from "@/components/Header.js";
import NavBar from "@/components/NavBar.js";
import Footer from "@/components/Footer.js";

export default function Layout({children}) {
    return (
        <div className="app-container">
            <Header title={"Joel and Nehan's Store"} />
            <NavBar links={['Home', 'About', 'Products']}/>
            <main className="content">{children}</main>
            <Footer />
        </div>

    );
}