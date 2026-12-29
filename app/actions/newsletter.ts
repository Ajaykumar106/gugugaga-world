'use server';

import { cookies } from 'next/headers';
import { subscribeNewsletter } from '@/lib/shopify';
import nodemailer from 'nodemailer';

const CLAIM_COOKIE = 'gg_nl_welcome_claimed';

export interface NewsletterActionResult {
  success?: boolean;
  firstTime?: boolean;
  couponCode?: string;
  message?: string;
  error?: string;
}

export async function submitNewsletter(formData: FormData): Promise<NewsletterActionResult> {
  // Honeypot anti-bot check
  const honeypot = ((formData.get('website') as string) || '').trim();
  if (honeypot) {
    return {
      success: true,
      firstTime: false,
      message: 'Thank you for subscribing!',
    };
  }

  const rawEmail = (formData.get('email') as string) || '';
  const email = rawEmail.trim().toLowerCase();

  if (
    !email ||
    email.length > 254 ||
    /[\r\n<>]/.test(email) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return { error: 'Please enter a valid email address.' };
  }

  const cookieStore = await cookies();
  const previousClaim = cookieStore.get(CLAIM_COOKIE)?.value;

  // 1. Register subscriber in Shopify (detects repeat email signups server-side)
  const subResult = await subscribeNewsletter(email).catch((err) => {
    console.error('Shopify newsletter failed:', err);
    return { success: true, alreadySubscribed: false, message: 'Subscribed' };
  });

  const alreadyClaimed =
    subResult.alreadySubscribed ||
    Boolean(previousClaim && previousClaim.toLowerCase() === email);

  if (alreadyClaimed) {
    return {
      success: true,
      firstTime: false,
      message:
        'This email is already subscribed! Your one-time 10% welcome code was issued on your very first signup.',
    };
  }

  // Mark welcome coupon as claimed in an HttpOnly Secure cookie
  const couponCode = (process.env.NEWSLETTER_DISCOUNT_CODE || 'GUGU10').trim();
  cookieStore.set(CLAIM_COOKIE, email, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
  });

  // 2. Send automated one-time welcome email via Nodemailer (if SMTP configured)
  const userEmail = process.env.EMAIL_USER;
  const appPassword = process.env.EMAIL_APP_PASSWORD;

  if (userEmail && appPassword) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: userEmail,
          pass: appPassword,
        },
      });

      const mailOptions = {
        from: `"Gugu Gaga World" <${userEmail}>`,
        to: email,
        subject: 'Welcome to Gugu Gaga World — Your One-Time 10% First-Order Code!',
        html: `
          <div style="font-family: 'Poppins', sans-serif; max-width: 600px; margin: 0 auto; background-color: #FFFDF8; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div style="background-color: #00A896; padding: 36px 20px; text-align: center;">
              <p style="color: #E6FFFA; margin: 0 0 8px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">First-Time Subscriber Welcome Gift</p>
              <h1 style="color: white; margin: 0; font-size: 26px; letter-spacing: 1px; text-transform: uppercase;">Welcome to Gugu Gaga World!</h1>
            </div>
            <div style="padding: 36px 28px; text-align: center;">
              <p style="color: #2D3748; font-size: 16px; line-height: 1.6; margin-bottom: 18px;">
                Thank you for joining the Gugu Gaga community! Enjoy <strong>10% OFF your very first order</strong> (valid once for new newsletter subscribers).
              </p>
              <p style="color: #4A5568; font-size: 14px; line-height: 1.6; margin-bottom: 22px;">
                Enter your single-use welcome code at checkout using this same email address:
              </p>
              <div style="background-color: #F7FAFC; border: 2px dashed #00A896; border-radius: 12px; padding: 20px; margin-bottom: 28px;">
                <h2 style="color: #00A896; font-size: 32px; letter-spacing: 4px; margin: 0;">${couponCode}</h2>
              </div>
              <a href="https://www.gugugagaworld.com/collections/all" style="display: inline-block; background-color: #2B514D; color: white; text-decoration: none; padding: 14px 32px; border-radius: 50px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">Shop Now &amp; Save 10%</a>
            </div>
            <div style="background-color: #EDF2F7; padding: 20px; text-align: center; color: #718096; font-size: 12px;">
              <p style="margin: 0 0 4px;">Valid once per subscribed customer on your first order at Gugu Gaga World.</p>
              <p style="margin: 0;">&copy; ${new Date().getFullYear()} Gugu Gaga World. All rights reserved.</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError);
    }
  }

  return {
    success: true,
    firstTime: true,
    couponCode,
    message: 'Welcome! Your one-time 10% first-order code is unlocked.',
  };
}
