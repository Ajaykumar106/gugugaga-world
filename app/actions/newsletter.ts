'use server';

import { subscribeNewsletter } from '@/lib/shopify';
import nodemailer from 'nodemailer';

export async function submitNewsletter(formData: FormData) {
  const rawEmail = (formData.get('email') as string) || '';
  const email = rawEmail.trim();

  if (
    !email ||
    email.length > 254 ||
    /[\r\n<>]/.test(email) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return { error: 'Please enter a valid email address.' };
  }

  // 1. Send the email to Shopify backend (if configured)
  await subscribeNewsletter(email).catch(err => console.error("Shopify newsletter failed:", err));

  // 2. Send automated welcome email using Nodemailer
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
        subject: 'Christmas Offer: 10% OFF Your First Order at Gugu Gaga World!',
        html: `
          <div style="font-family: 'Poppins', sans-serif; max-width: 600px; margin: 0 auto; background-color: #FFFDF8; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div style="background-color: #00A896; padding: 36px 20px; text-align: center;">
              <p style="color: #E6FFFA; margin: 0 0 8px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Christmas Special Offer</p>
              <h1 style="color: white; margin: 0; font-size: 28px; letter-spacing: 1px; text-transform: uppercase;">Welcome to Gugu Gaga World!</h1>
            </div>
            <div style="padding: 36px 28px; text-align: center;">
              <p style="color: #2D3748; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Thank you for signing up! Enjoy <strong>10% OFF your very first order</strong> as part of our Christmas Offer.
              </p>
              <p style="color: #4A5568; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
                Apply the coupon code below at checkout:
              </p>
              
              <div style="background-color: #F7FAFC; border: 2px dashed #00A896; border-radius: 12px; padding: 20px; margin-bottom: 28px;">
                <h2 style="color: #00A896; font-size: 32px; letter-spacing: 4px; margin: 0;">GUGU10</h2>
              </div>
              
              <a href="https://www.gugugagaworld.com/collections/all" style="display: inline-block; background-color: #2B514D; color: white; text-decoration: none; padding: 14px 32px; border-radius: 50px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">Shop Now &amp; Save 10%</a>
            </div>
            <div style="background-color: #EDF2F7; padding: 20px; text-align: center; color: #718096; font-size: 12px;">
              <p style="margin: 0 0 4px;">You received this email because you subscribed at Gugu Gaga World.</p>
              <p style="margin: 0;">&copy; ${new Date().getFullYear()} Gugu Gaga World. All rights reserved.</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.error("Failed to send welcome email:", emailError);
      // We don't return an error to the user if the email fails, they still successfully subscribed
    }
  } else {
    console.warn("EMAIL_USER or EMAIL_APP_PASSWORD missing. Welcome email not sent.");
  }
  
  return { success: 'Successfully subscribed! Check your email for your 10% off code.' };
}
