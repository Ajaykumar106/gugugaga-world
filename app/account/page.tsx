import { redirect } from "next/navigation";
export const metadata = { robots: { index: false, follow: false } };
export default function AccountPage() { 
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || 'puffy-penguin.myshopify.com';
  redirect(`https://${domain}/account/login`); 
}
