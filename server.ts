import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

dotenv.config({ override: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

// Temporary UNITHIX campaign notification recipient, easily configurable via UNITHIX_NOTIFICATION_EMAIL
const TARGET_NOTIFICATION_EMAIL = process.env.UNITHIX_NOTIFICATION_EMAIL || 'iamanshx9@gmail.com';

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '200kb' }));

  // In-memory rate limiting and duplicate debounce map
  const recentSubmissions = new Map<string, number>();

  // Helper cleanup every minute
  setInterval(() => {
    const now = Date.now();
    for (const [key, timestamp] of recentSubmissions.entries()) {
      if (now - timestamp > 60000) {
        recentSubmissions.delete(key);
      }
    }
  }, 30000);

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'healthy',
      service: 'UNITHIX Platform API',
      notificationRecipient: TARGET_NOTIFICATION_EMAIL,
    });
  });

  // Campaign Inquiry Notification Endpoint
  app.post('/api/notify-inquiry', async (req, res) => {
    try {
      const {
        name,
        email,
        company,
        phone,
        website,
        campaignType,
        targetCity,
        targetRegion,
        targetAudience,
        objectives,
        campaignDates,
        budget,
        requirements,
        brief,
        fileName,
        submittedAt,
        botField,
      } = req.body;

      // 1. Honeypot check (Spam Protection)
      if (botField) {
        console.warn('[SPAM BLOCKED] Honeypot trigger received.');
        return res.status(400).json({ error: 'Invalid submission parameters.' });
      }

      // 2. Field validation
      const resolvedLocation = targetCity || targetRegion;
      const resolvedRequirements = requirements || brief;

      if (!name || !email || !company || !campaignType) {
        return res.status(400).json({ error: 'Name, email, company, and campaign type are required.' });
      }

      // 3. Duplicate debounce protection (15 second window per email+company)
      const dedupeKey = `${String(email).trim().toLowerCase()}_${String(company).trim().toLowerCase()}`;
      const now = Date.now();
      const lastSubmission = recentSubmissions.get(dedupeKey);
      if (lastSubmission && now - lastSubmission < 15000) {
        return res.status(429).json({
          error: 'A submission from this brand was recently received. Please wait a moment before submitting again.',
        });
      }
      recentSubmissions.set(dedupeKey, now);

      // 4. Format notification according to brand specifications
      const recipientEmail = TARGET_NOTIFICATION_EMAIL;
      const formattedTimestamp = submittedAt || new Date().toISOString();
      const emailSubject = `New UNITHIX Campaign Inquiry — ${String(company).trim()} (${String(campaignType).trim()})`;
      const emailBody = `New integrated campaign inquiry received on UNITHIX.

COMPANY INFORMATION:
-------------------
Brand / Company: ${String(company).trim()}
Contact Person:  ${String(name).trim()}
Work Email:      ${String(email).trim()}
Phone Number:    ${phone ? String(phone).trim() : 'Not provided'}
Website:         ${website ? String(website).trim() : 'Not provided'}

CAMPAIGN SPECIFICATIONS:
-----------------------
Campaign Type:   ${String(campaignType).trim()}
Target City/Loc: ${resolvedLocation ? String(resolvedLocation).trim() : 'Not specified'}
Target Audience: ${targetAudience ? String(targetAudience).trim() : 'Not specified'}
Objectives:      ${objectives ? String(objectives).trim() : 'Not specified'}
Expected Dates:  ${campaignDates ? String(campaignDates).trim() : 'Flexible'}
Estimated Budget:${budget ? String(budget).trim() : 'Not specified'}
Attachment:      ${fileName ? String(fileName).trim() : 'None'}

REQUIREMENTS & BRIEF:
--------------------
${resolvedRequirements ? String(resolvedRequirements).trim() : 'No additional notes provided.'}

---------------------------------------------------------------
Submitted At: ${formattedTimestamp}
Status: New`;

      console.log('===============================================================');
      console.log('[UNITHIX INTEGRATED CAMPAIGN INQUIRY DISPATCH]');
      console.log(`Recipient: ${recipientEmail}`);
      console.log(`Subject: ${emailSubject}`);
      console.log('---------------------------------------------------------------');
      console.log(emailBody);
      console.log('===============================================================');

      // 5. Check if SMTP configuration is provided in environment
      const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
      const smtpUser = process.env.SMTP_USER || 'iamanshx9@gmail.com';
      const smtpPass = process.env.SMTP_PASS;
      const smtpPort = Number(process.env.SMTP_PORT) || 587;
      const smtpFrom = process.env.SMTP_FROM || `"UNITHIX Campaigns" <${smtpUser}>`;

      const hasValidPass =
        smtpPass &&
        smtpPass.trim() !== '' &&
        !smtpPass.includes('[') &&
        !smtpPass.toLowerCase().includes('your gmail app password');

      if (hasValidPass) {
        try {
          const cleanedPass = smtpPass.replace(/\s+/g, '');

          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: {
              user: smtpUser,
              pass: cleanedPass,
            },
          });

          // Send admin dispatch
          await transporter.sendMail({
            from: smtpFrom,
            to: recipientEmail,
            subject: emailSubject,
            text: emailBody,
          });

          // Send client confirmation if email is valid
          try {
            await transporter.sendMail({
              from: smtpFrom,
              to: String(email).trim(),
              subject: `UNITHIX — Campaign Brief Received (${String(company).trim()})`,
              text: `Hello ${String(name).trim()},\n\nThank you for reaching out to UNITHIX. We have received your campaign inquiry for "${String(campaignType).trim()}".\n\nOur team is reviewing your brief and will get in touch shortly to schedule a planning discussion and prepare a tailored campaign proposal.\n\nBest regards,\nThe UNITHIX Team\nWe Make Brands Unmissable.\nhttps://unithix.ai.studio`,
            });
          } catch (clientMailErr) {
            console.warn('[CLIENT CONFIRMATION EMAIL WARNING]:', clientMailErr);
          }

          console.log(`[EMAIL DISPATCH SUCCESS] Delivered to ${recipientEmail}`);
          return res.status(200).json({
            success: true,
            emailSent: true,
            recipient: recipientEmail,
          });
        } catch (mailError) {
          console.error('[EMAIL DISPATCH ERROR] Failed sending via SMTP:', mailError);
          return res.status(200).json({
            success: true,
            emailSent: false,
            message: 'Inquiry saved securely in Firestore. Email delivery encountered an SMTP issue.',
          });
        }
      } else {
        console.log('[EMAIL CONFIG NOTE] SMTP_PASS not yet provided or contains placeholder. Inquiry safely recorded in Firestore.');
        return res.status(200).json({
          success: true,
          emailSent: false,
          note: 'Inquiry saved in Firestore. Configure SMTP_PASS in .env to dispatch live emails.',
        });
      }
    } catch (error) {
      console.error('[API ERROR] /api/notify-inquiry:', error);
      return res.status(500).json({ error: 'Internal server error processing notification.' });
    }
  });

  // Book a Call / 20-Min Campus Briefing Notification Endpoint
  app.post('/api/notify-booking', async (req, res) => {
    try {
      const {
        name,
        email,
        company,
        preferredTime,
        context,
        createdAt,
        botField,
      } = req.body;

      // 1. Honeypot check (Spam Protection)
      if (botField) {
        console.warn('[SPAM BLOCKED] Honeypot trigger received on booking.');
        return res.status(400).json({ error: 'Invalid submission parameters.' });
      }

      // 2. Field validation
      if (!name || !email || !company || !preferredTime) {
        return res.status(400).json({ error: 'Name, email, company, and preferred time window are required.' });
      }

      // 3. Duplicate debounce protection (15 second window per email+company)
      const dedupeKey = `call_${String(email).trim().toLowerCase()}_${String(company).trim().toLowerCase()}`;
      const now = Date.now();
      const lastSubmission = recentSubmissions.get(dedupeKey);
      if (lastSubmission && now - lastSubmission < 15000) {
        return res.status(429).json({
          error: 'A booking request from this brand was recently received. Please wait a moment before submitting again.',
        });
      }
      recentSubmissions.set(dedupeKey, now);

      const recipientEmail = TARGET_NOTIFICATION_EMAIL;
      const formattedTimestamp = createdAt || new Date().toISOString();
      const trimmedContext = context && String(context).trim() ? String(context).trim() : 'None provided';

      // 4. Format notification according to exact brief specifications:
      // NEW UNITHIX CALL BOOKING
      //
      // and include:
      // Name:
      // Work Email:
      // Company / Brand:
      // Preferred Time:
      // Brief Context:
      // Submitted At:
      const adminEmailSubject = `NEW UNITHIX CALL BOOKING — ${String(company).trim()}`;
      const adminEmailBody = `NEW UNITHIX CALL BOOKING

Name: ${String(name).trim()}
Work Email: ${String(email).trim()}
Company / Brand: ${String(company).trim()}
Preferred Time: ${String(preferredTime).trim()}
Brief Context: ${trimmedContext}
Submitted At: ${formattedTimestamp}`;

      console.log('===============================================================');
      console.log('[UNITHIX CALL BOOKING DISPATCH]');
      console.log(`Recipient: ${recipientEmail}`);
      console.log(`Subject: ${adminEmailSubject}`);
      console.log('---------------------------------------------------------------');
      console.log(adminEmailBody);
      console.log('===============================================================');

      // Confirmation email to the person who submitted the form
      const confirmationSubject = 'UNITHIX Campus Strategy Briefing — Request Received';
      const confirmationBody = `Hello ${String(name).trim()},

Thank you for requesting a 20-minute campus strategy briefing with UNITHIX.

We have received your briefing request with the following details:
• Company / Brand: ${String(company).trim()}
• Preferred Time: ${String(preferredTime).trim()}
• Brief Context: ${trimmedContext}
• Submitted At: ${formattedTimestamp}

Our campus operations team has received your request and will follow up shortly to confirm the exact meeting time and share the briefing details.

Best regards,
The UNITHIX Campus Network Team
iamanshx9@gmail.com`;

      const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
      const smtpUser = process.env.SMTP_USER || 'iamanshx9@gmail.com';
      const smtpPass = process.env.SMTP_PASS;
      const smtpPort = Number(process.env.SMTP_PORT) || 587;
      const smtpFrom = process.env.SMTP_FROM || `"UNITHIX Campus Network" <${smtpUser}>`;

      const hasValidPass =
        smtpPass &&
        smtpPass.trim() !== '' &&
        !smtpPass.includes('[') &&
        !smtpPass.toLowerCase().includes('your gmail app password');

      if (!hasValidPass) {
        console.warn('[EMAIL CONFIG NOTE] SMTP_PASS not set or invalid.');
        return res.status(500).json({
          success: false,
          error: 'Email notification service is not configured on the server.',
        });
      }

      const cleanedPass = smtpPass.replace(/\s+/g, '');
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: cleanedPass,
        },
      });

      // Send the admin notification email
      await transporter.sendMail({
        from: smtpFrom,
        to: recipientEmail,
        subject: adminEmailSubject,
        text: adminEmailBody,
      });
      console.log(`[EMAIL DISPATCH SUCCESS] Call booking notification sent to ${recipientEmail}`);

      // Send the user confirmation email
      try {
        await transporter.sendMail({
          from: smtpFrom,
          to: String(email).trim(),
          subject: confirmationSubject,
          text: confirmationBody,
        });
        console.log(`[EMAIL DISPATCH SUCCESS] Confirmation email sent to ${String(email).trim()}`);
      } catch (clientErr) {
        console.warn('[EMAIL DISPATCH WARNING] Could not send confirmation to user email:', clientErr);
      }

      return res.status(200).json({
        success: true,
        emailSent: true,
        recipient: recipientEmail,
      });
    } catch (error) {
      console.error('[API ERROR] /api/notify-booking:', error);
      return res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error processing booking notification.',
      });
    }
  });

  // Mount Vite middleware in dev or serve dist in production
  if (!isProduction) {
    const fs = await import('fs/promises');
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const rawTemplate = await fs.readFile(path.resolve(__dirname, 'index.html'), 'utf-8');
        const html = await vite.transformIndexHtml(url, rawTemplate);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        if (e instanceof Error) {
          vite.ssrFixStacktrace(e);
        }
        next(e);
      }
    });
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UNITHIX App Server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start UNITHIX server:', err);
  process.exit(1);
});
