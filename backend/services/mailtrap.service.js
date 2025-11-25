import { mailtrapClient, SENDER, EMAIL_TEMPLATE_IDS, EMAIL_TEMPLATE_VARIABLES } from '../config/mailtrap.config.js';
import { getClientUrl, getCurrentDateTime } from '../helpers/helper.js';
import nodemailer from 'nodemailer';


/**
 * Sends a verification email with a verification code to the specified email address.
 * This function should call when a user signs up an account.
 *
 * @param {string} email - The email address to send the verification email to.
 * @param {string} verificationCode - The verification code to include in the email.
 * @returns {Promise<void>} - A promise that resolves when the email is sent successfully.
 * @throws {Error} - Throws an error if the email sending fails.
 */

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,     // e.g., smtp.gmail.com
  port: process.env.SMTP_PORT,     // e.g., 587
  secure: false,                   // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendVerificationEmail = async (email, verificationToken) => {
  const baseURL = getClientUrl(); // returns your frontend URL
  const verificationUrl = `${baseURL}/verify/email?token=${verificationToken}`;

  const mailOptions = {
    from: '"KFlix" <no-reply@kflix.com>',
    to: email,
    subject: 'Verify your KFlix account',
    html: `
      <h2>Welcome to KFlix!</h2>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verificationUrl}">Verify Email</a>
      <p>This link will expire in 24 hours.</p>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Verification email sent:', info.messageId);
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw new Error(`Couldn't send verification email: ${error.message}`);
  }
};

/**
 * Sends a welcome email to the specified email address.
 * This function should call when a user successfully signs up an account.
 */
export const sendWelcomeEmail = async (email, name) => {
  const baseURL = getClientUrl();

  const mailOptions = {
    from: '"KFlix" <no-reply@kflix.com>',
    to: email,
    subject: `Welcome to KFlix, ${name}! 🎉`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #121212; color: #fff;">
        <h2 style="color: #e50914;">Welcome to KFlix, ${name}!</h2>
        <p>We're thrilled to have you onboard. You can now enjoy your favorite shows and movies.</p>
        <p><a href="${baseURL}" style="color: #e50914; text-decoration: none; font-weight: bold;">Go to KFlix</a></p>
        <p style="margin-top: 30px; font-size: 12px; color: #aaa;">This is an automated message. Please do not reply.</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Welcome email sent successfully:', info.messageId);
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    throw new Error(`Couldn't send welcome email: ${error.message}`);
  }
};

/**
 * Sends a password reset email to the specified email address.
 * This function should be called when a user requests a password reset.
 *
 * @param {string} email - The email address to send the password reset email to.
 * @param {string} url - The URL of the password reset page with a unique token.
 * @returns {Promise<void>} - A promise that resolves when the email is sent successfully.
 * @throws {Error} - Throws an error if the email sending fails.
 */
export const sendPasswordResetEmail = async (email, url) => {
  // Prepare the email content with the email and password reset link
  const recipients = [{ email }];
  try {
    const response = await mailtrapClient.send({
      from: SENDER,
      to: recipients,
      template_uuid: EMAIL_TEMPLATE_IDS.reset_password_email,
      template_variables: {
        ...EMAIL_TEMPLATE_VARIABLES,
        company_info_website_url: url,
        email: email,
        signup_timestamp: getCurrentDateTime(),
      },
    });
    // If no error occurred, log the successful email sending
    console.log('Password reset email sent successfully', response);
  } catch (error) {
    // In case of any error, log it and re-throw the error for proper handling
    console.error('Error sending password reset email', error);
    throw new Error(`Couldn't send password reset email: ${error.message}`);
  }
};

/**
 * Sends a password reset success email to the specified email address.
 * This function should be called when a user successfully resets their password.
 *
 * @param {string} email - The email address to send the password reset success email to.
 * @returns {Promise<void>} - A promise that resolves when the email is sent successfully.
 * @throws {Error} - Throws an error if the email sending fails.
 */
export const sendPasswordResetSuccessEmail = async (email) => {
  // Prepare the email content with the email
  const recipients = [{ email }];
  try {
    const response = await mailtrapClient.send({
      from: SENDER,
      to: recipients,
      template_uuid: EMAIL_TEMPLATE_IDS.reset_password_confirmation_email,
      template_variables: {
        ...EMAIL_TEMPLATE_VARIABLES,
        email: email,
        confirmation_timestamp: getCurrentDateTime(),
      },
    });
    // If no error occurred, log the successful email sending
    console.log('Password reset email sent successfully', response);
  } catch (error) {
    // In case of any error, log it and re-throw the error for proper handling
    console.error('Error sending password reset email', error);
    throw new Error(`Couldn't send password reset email: ${error.message}`);
  }
};
