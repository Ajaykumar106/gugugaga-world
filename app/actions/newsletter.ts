'use server';

import { subscribeNewsletter } from '@/lib/shopify';

export async function submitNewsletter(formData: FormData) {
  const email = formData.get('email') as string;
  
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }

  const result = await subscribeNewsletter(email);
  
  if (result.success) {
    return { success: result.message };
  } else {
    return { error: result.message };
  }
}
