import { getProductByHandle } from './lib/shopify.ts';

async function checkProduct() {
  const product = await getProductByHandle('cute-penguin-plush-toy');
  console.log('Product Title:', product?.title);
  console.log('Product Images Length:', product?.images?.length);
  console.log('Product Images:', product?.images);
  console.log('Description HTML length:', product?.descriptionHtml?.length);
  console.log('Does Description have img tags?', product?.descriptionHtml?.includes('<img'));
}

checkProduct();
