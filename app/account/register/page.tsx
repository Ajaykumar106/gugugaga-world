import { redirect } from 'next/navigation';

export const metadata = {
  title: "Create Account | Gugu Gaga World",
};

export default function RegisterPage() {
  // Redirect to the real Shopify hosted register page
  redirect('https://puffy-penguin.myshopify.com/account/register');
}
