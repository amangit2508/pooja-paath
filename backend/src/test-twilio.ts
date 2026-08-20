import 'dotenv/config';
import twilio from 'twilio';

async function testTwilioSMS() {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_PHONE_NUMBER;

  // 👉 ENTER YOUR ACTUAL VERIFIED PHONE NUMBER HERE (in +91XXXXXXXXXX format):
  const toMobile = '+91XXXXXXXXXX'; 
  const testOTP = '749123';

  console.log('--- TESTING TWILIO SMS DISPATCH ---');
  console.log('Account SID:', accountSid ? `${accountSid.substring(0, 8)}...` : 'MISSING');
  console.log('From Phone:', fromNumber);
  console.log('To Mobile:', toMobile);

  if (!accountSid || !authToken || !fromNumber) {
    console.error('❌ Error: Missing Twilio credentials in backend/.env');
    return;
  }

  try {
    const client = twilio(accountSid, authToken);
    const message = await client.messages.create({
      body: `Your YatraPuja login verification code is ${testOTP}. Valid for 10 minutes.`,
      from: fromNumber,
      to: toMobile,
    });

    console.log('\n✅ SUCCESS! Twilio accepted the message.');
    console.log('Message SID:', message.sid);
    console.log('Status:', message.status);
    console.log('Check your mobile phone for the SMS!');
  } catch (error: any) {
    console.error('\n❌ TWILIO ERROR:', error.message);
    if (error.code === 21608) {
      console.error('👉 Fix: You must add your phone number under "Verified Caller IDs" in Twilio Console.');
    }
  }
}

testTwilioSMS();