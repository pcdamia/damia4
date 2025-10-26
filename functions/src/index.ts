import {onDocumentCreated} from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import {initializeApp} from "firebase-admin/app";
import * as nodemailer from "nodemailer";

// Initialize Firebase Admin
initializeApp();

// Email configuration for Gmail
const emailConfig = {
  service: "gmail",
  auth: {
    user: "no-reply@damiatech.com",
    pass: process.env.EMAIL_PASSWORD, // Set this in Firebase Functions config
  },
};

// Create email transporter
const transporter = nodemailer.createTransport(emailConfig);

// Cloud Function that triggers when a new document is added to mail collection
export const sendEmail = onDocumentCreated(
  "mail/{documentId}",
  async (event) => {
    try {
      const emailData = event.data?.data();
      const documentId = event.params.documentId;

      if (!emailData) {
        logger.error("No email data found");
        return;
      }

      logger.info(`Processing email document: ${documentId}`);

      // Send email
      const emailOptions = {
        from: "no-reply@damiatech.com",
        to: emailData.to,
        subject: emailData.message.subject,
        html: emailData.message.html,
        text: emailData.message.text,
      };

      await transporter.sendMail(emailOptions);

      // Update the document with delivery status
      const {getFirestore} = await import("firebase-admin/firestore");
      const db = getFirestore();
      await db.collection("mail").doc(documentId).update({
        delivery: {
          state: "SUCCESS",
          startTime: new Date().toISOString(),
          endTime: new Date().toISOString(),
          attempts: 1,
          error: null,
        },
      });

      logger.info(`Email sent successfully for document: ${documentId}`);
    } catch (error) {
      logger.error("Error sending email:", error);

      // Update the document with error status
      const {getFirestore} = await import("firebase-admin/firestore");
      const db = getFirestore();
      await db.collection("mail").doc(event.params.documentId).update({
        delivery: {
          state: "ERROR",
          startTime: new Date().toISOString(),
          endTime: new Date().toISOString(),
          attempts: 1,
          error: error instanceof Error ? error.message : String(error),
        },
      });

      throw error;
    }
  }
);
