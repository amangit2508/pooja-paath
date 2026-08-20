import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

export const sendRealSMS = async (toMobile: string, otpCode: string): Promise<boolean> => {
  // Ensure formatted with +91 country code (E.164 format)
  let formattedNumber = toMobile.trim();
  if (!formattedNumber.startsWith('+')) {
    formattedNumber = `+91${formattedNumber.replace(/\D/g, '').slice(-10)}`;
  }

  if (!accountSid || !authToken || !fromNumber) {
    console.warn('[SMS NOTICE] Twilio credentials missing in backend/.env');
    console.log(`[DEV CONSOLE OTP] For ${formattedNumber}: ${otpCode}`);
    return false;
  }

  try {
    const client = twilio(accountSid, authToken);
    const message = await client.messages.create({
      body: `Your YatraPuja verification code is ${otpCode}. Valid for 10 minutes. Do not share this code.`,
      from: fromNumber,
      to: formattedNumber,
    });

    console.log(`[TWILIO DELIVERED] OTP ${otpCode} sent to ${formattedNumber}. SID: ${message.sid}`);
    return true;
  } catch (err: any) {
    console.error('[TWILIO FAILED]', err.message);
    return false;
  }
};