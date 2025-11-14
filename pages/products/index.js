import {useContext, useEffect} from "react";
import {useRouter} from "next/router";
import ProductList from "@/components/ProductList.js";
import {ProductContext} from "@/components/ProductContext.js";
import {log} from "next/dist/server/typescript/utils";

//posts and error come from gets static
function Products({products, error, page, totalPages}) {

    const {setProducts} = useContext(ProductContext);
    const router = useRouter();


    //initialize post context with CMS features post
    if (products) {
        console.log('Setting post is ProductContext', products);
        setProducts(products);
    }

    const handlePageChange = (newPage) => {
        router.push(`/products?page=${newPage}`);
    }

    return (

        <>
            <section className="card">
                <h1>Products</h1>
                {error ? (
                    <p role="alert">{error}</p>
                ) : (
                    <ProductList
                        page={page}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />

                )}
            </section>
        </>
    )
}


//Server-side paging using getServerSideProps so `?page=` functions correctly
export async function getServerSideProps({query}) {
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
    const envId = process.env.CONTENTFUL_ENV || 'master';
    const contentType = 'product';
    const limit = 5;
    const page = parseInt(query.page || '1', 10);
    const skip = (page - 1) * limit;

    const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/${envId}/entries?content_type=${contentType}&access_token=${accessToken}&limit=${limit}&skip=${skip}&include=2`;

    try {
        console.log('Fetching products from Contentful');

        const response = await fetch(url);

        if (!response.ok) {
            console.log('Failed to fetch products', response.status, response.statusText);
            throw new Error('Failed to fetch Contentful products');
        }

        const data = await response.json();
        console.log('Contentful API response', data);

        const assetLookup = {};
        data.includes?.Asset?.forEach(asset => {
            assetLookup[asset.sys.id] = asset.fields.file.url;
        });

        const products = data.items
            .filter(item => item.fields)
            .slice(0, 5)
            .map(item => {
                const imageId = item.fields.image?.sys?.id;
                const imageUrl = imageId ? assetLookup[imageId] : null;

                return {
                    id: item.sys.id,
                    author: item.fields.author || 'Unknown',
                    title: item.fields.title || 'Untitled Product',
                    description: item.fields.description || null,
                    image: imageUrl || null
                };
            });




        const totalProducts = data.total || 0;
        const totalPages = Math.ceil(totalProducts / limit);

        return {
            props: {
                products,
                error: null,
                page,
                totalPages
            },
        };
    } catch (err) {
        console.error('Error in getServerSideProps()', err.message);

        return {
            props: {
                products: [],
                error: 'Failed to fetch products: ' + err.message,
                page: 1,
                totalPages: 1,
            },
        };
    }
}

export default Products;
