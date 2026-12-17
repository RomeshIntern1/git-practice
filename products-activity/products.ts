interface Product {
  id: number;
  title: string;
  price: number;
}

interface ProductsResponse {
  products: Product[];
}

async function main() {
  const url = "https://dummyjson.com/products?limit=10";

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data: ProductsResponse = await response.json();
  const products = data.products;

  // (1) Count how many products cost more than 100 using filter
  const expensiveProducts = products.filter((product) => product.price > 100);
  const countOver100 = expensiveProducts.length;

  // (2) Find the cheapest product using sort on a copy
  const sortedByPrice = [...products].sort((a, b) => a.price - b.price);
  const cheapestProduct = sortedByPrice[0];

  console.log(`(1) Products costing more than $100: ${countOver100}`);
  console.log(
    `(2) Cheapest product: ${cheapestProduct.title} ($${cheapestProduct.price})`
  );
}

main().catch((error) => {
  console.error("Failed to fetch products:", error);
});


// (1) Products costing more than $100: ...
// (2) Cheapest product: ... ($...)
