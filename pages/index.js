
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import {useContext, useEffect} from "react";
import {useRouter} from "next/router";
import ProductList from "@/components/ProductList";
import {ProductContext} from "@/components/ProductContext";

export default function Home({products, error, page, totalProducts, totalPages}) {

  const {setProducts} = useContext(ProductContext);
  const router = useRouter();

  useEffect(() => {
    if (products) setProducts(products);
  }, [products, setProducts]);

  const handlePageChange = (newPage) => {
    router.push(`/?page=${newPage}`);
  }

  return (
      <div className="app-container">
        <Header title="Joel and Nehan's Store" />
        <NavBar links={['Home', 'About', 'Products']} />

        <main className="content">
          <section className="card">
            <h1>Hello React</h1>
            <h1>Welcome to our INFT 3102 blog platform</h1>
            <img src="/assets/images/placeholder.webp" alt="Blog placeholder" width="300" height="200"/>
          </section>
        </main>
        <Footer/>

      </div>


  );
}

//Server-side paging using getServerSideProps so `?page=` functions correctly
// Server-side paging using getServerSideProps so `?page=` functions correctly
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
                content: item.fields.body ?? null,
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
