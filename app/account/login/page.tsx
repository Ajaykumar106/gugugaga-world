import { redirect } from 'next/navigation';

export const metadata = {
  title: "Login | Gugu Gaga World",
};

export default function LoginPage() {
  // Redirect to the real Shopify hosted login page so users can use Google Login
  // and securely access their real orders.
  redirect('https://puffy-penguin.myshopify.com/account/login');
}
