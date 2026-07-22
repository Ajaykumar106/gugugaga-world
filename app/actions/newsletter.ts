'use server';

import { subscribeNewsletter } from '@/lib/shopify';
import nodemailer from 'nodemailer';

export async function submitNewsletter(formData: FormData) {
  const email = formData.get('email') as string;
  
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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
        from: `"Gugugaga World" <${userEmail}>`,
        to: email,
        subject: 'Welcome to Gugugaga World! Here is your 10% OFF code 🎉',
        html: `
          <div style="font-family: 'Poppins', sans-serif; max-width: 600px; margin: 0 auto; background-color: #FFFDF8; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div style="background-color: #00A896; padding: 40px 20px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px; letter-spacing: 2px; text-transform: uppercase;">Welcome to the Family!</h1>
            </div>
            <div style="padding: 40px 30px; text-align: center;">
              <p style="color: #2D3748; font-size: 16px; line-height: 1.6; margin-bottom: 24px;">
                Gugugaga is sending his warmest regards! Thank you for joining our community of kawaii lovers and plushie collectors.
              </p>
              <p style="color: #2D3748; font-size: 16px; line-height: 1.6; margin-bottom: 32px;">
                As a token of our appreciation, please enjoy <strong>10% OFF</strong> your very first order with us. Use the code below at checkout:
              </p>
              
              <div style="background-color: #F7FAFC; border: 2px dashed #00A896; border-radius: 8px; padding: 20px; margin-bottom: 32px;">
                <h2 style="color: #00A896; font-size: 32px; letter-spacing: 4px; margin: 0;">GUGU10</h2>
              </div>
              
              <a href="https://gugugagaworld.com" style="display: inline-block; background-color: #2D3748; color: white; text-decoration: none; padding: 16px 32px; border-radius: 50px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">Shop Now</a>
            </div>
            <div style="background-color: #EDF2F7; padding: 20px; text-align: center; color: #718096; font-size: 12px;">
              <p>You received this email because you subscribed to Gugugaga World.</p>
              <p>&copy; ${new Date().getFullYear()} Gugugaga World. All rights reserved.</p>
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
