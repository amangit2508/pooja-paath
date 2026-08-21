import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

export const sendRealSMS = async (toMobile: string, otpCode: string): Promise<boolean> => {
  let formattedNumber = toMobile.trim();
  if (!formattedNumber.startsWith('+')) {
    formattedNumber = `+91${formattedNumber.replace(/\D/g, '').slice(-10)}`;
  }

  // Option: Twilio Verify Service (Bypasses template restrictions on trial accounts)
  if (accountSid && authToken && verifyServiceSid) {
    try {
      const client = twilio(accountSid, authToken);
      const verification = await client.verify.v2
        .services(verifyServiceSid)
        .verifications.create({
          to: formattedNumber,
          channel: 'sms',
        });

      console.log(`[TWILIO VERIFY DISPATCHED] Status: ${verification.status} to ${formattedNumber}`);
      return true;
    } catch (err: any) {
      console.error('[TWILIO VERIFY ERROR]', err.message);
    }
  }

  // Console fallback for testing
  console.log(`[DEV FALLBACK OTP] For ${formattedNumber}: ${otpCode}`);
  return false;
};

export const checkTwilioOTP = async (toMobile: string, code: string): Promise<boolean> => {
  let formattedNumber = toMobile.trim();
  if (!formattedNumber.startsWith('+')) {
    formattedNumber = `+91${formattedNumber.replace(/\D/g, '').slice(-10)}`;
  }

  if (accountSid && authToken && verifyServiceSid) {
    try {
      const client = twilio(accountSid, authToken);
      const check = await client.verify.v2
        .services(verifyServiceSid)
        .verificationChecks.create({
          to: formattedNumber,
          code,
        });

      return check.status === 'approved';
    } catch (err: any) {
      console.error('[TWILIO VERIFY CHECK ERROR]', err.message);
      return false;
    }
  }
  return false;
};