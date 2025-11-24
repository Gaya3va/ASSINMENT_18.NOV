const products = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 20 },
  { name: "Keyboard", price: 60 }
];

function processProducts(items) {
  const productNames = items.map(product => product.name);

  items.forEach(product => {
    const message =
      product.price > 50
        ? `${product.name} is above $50`
        : `${product.name} is below $50`;
    console.log(message);
  });

  return productNames;
}

processProducts(products);
