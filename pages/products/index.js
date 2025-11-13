import Header from "@/components/Header.js";
import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import {useContext, useEffect} from "react";
import {useRouter} from "next/router";
import ProductList from "@/components/ProductList";
import {ProductContext} from "@/components/ProductContext";

//posts and error come from gets static
function Products({products, error, page, totalProducts, totalPages}) {

    const {setProducts} = useContext(ProductContext);
    const router = useRouter();


    //initialize post context with CMS features post
    if(products){
        console.log('Setting post is PostContext', products);
        setProducts(products);
    }

    useEffect(() => {
        if (products) setProducts(products);
    }, [products, setProducts]);

    const handlePageChange = (newPage) => {
        router.push(`/?page=${newPage}`);
    }

    return (

        <div className="app-container">
            <Header title={"My blog Platform"} />
            <Navbar links={['Home', 'About' , 'Products']} />

            <main className="content">
                <section className="card">
                    <h1>Products</h1>
                    { error ? (
                        <p role="alert">{error}</p>
                    ) : (
                        <ProductList
                            page={page}
                            totalProducts={totalProducts}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />

                    )}
                </section>
            </main>
            <Footer />
        </div>
    )
}


//Server-side paging using getServerSideProps so `?page=` functions correctly
export async function getServerSideProps({ query }) {
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
    const envId = process.env.CONTENTFUL_ENV || 'master';
    const contentType = 'product';
    const limit = 5;
    const page = parseInt(query.page || '1', 10);
    const skip = (page - 1) * limit;

    const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/${envId}/entries?content_type=${contentType}&access_token=${accessToken}&limit=${limit}&skip=${skip}`;

    try {
        console.log('Fetching products from Contentful');

        const response = await fetch(url);

        if (!response.ok) {
            console.log('Failed to fetch products', response.status, response.statusText);
            throw new Error('Failed to fetch Contentful products');
        }

        const data = await response.json();
        console.log('Contentful API response', data);

        const products = data.items
            .filter((item) => item.fields) // ✅ Skip malformed entries
            .slice(0, 5)
            .map((item) => ({
                id: item.sys.id ?? null,
                title: item.fields.title ?? 'Untitled Product',
                content: item.fields.body ?? null, // ✅ Prevents `undefined` serialization
                author: item.fields.author ?? 'Unknown',
                image: item.fields.image?.fields?.file?.url || null,
            }));

        const totalProducts = data.total || 0;
        const totalPages = Math.ceil(totalProducts / limit);

        return {
            props: {
                products,
                error: null,
                page,
                totalProducts,
                totalPages,
            },
        };
    } catch (err) {
        console.error('Error in getServerSideProps()', err.message);

        return {
            props: {
                products: [],
                error: 'Failed to fetch products: ' + err.message,
                page: 1,
                totalProducts: 0,
                totalPages: 1,
            },
        };
    }
}

export default Products;
