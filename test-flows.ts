import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function runTests() {
  console.log('--- Testing Flow A: Plan a Campaign Notification ---');
  const inquiryRes = await fetch('http://localhost:3000/api/notify-inquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Verification Tester',
      email: 'tester.campaign@example.com',
      company: 'Test Brand Co 2',
      campaignType: 'Campus Takeover',
      targetRegion: 'Delhi NCR',
      brief: 'Automated end-to-end verification of campaign inquiry flow.',
      submittedAt: new Date().toISOString(),
    }),
  });

  const inquiryData = await inquiryRes.json();
  console.log('Inquiry response status:', inquiryRes.status);
  console.log('Inquiry response data:', JSON.stringify(inquiryData));

  console.log('\n--- Testing Flow B: Book a Call (Firestore + Email Notification) ---');
  
  // 1. Test Firestore save to call_bookings
  const bookingPayload = {
    name: 'Briefing Lead Tester',
    email: 'iamanshx9@gmail.com',
    company: 'Alpha Campus Labs 2',
    preferredTime: 'Tomorrow',
    context: 'Testing 20-min strategy briefing booking flow verification.',
    createdAt: new Date().toISOString(),
    status: 'new',
  };

  const docRef = await addDoc(collection(db, 'call_bookings'), bookingPayload);
  console.log('Firestore write success! Doc ID:', docRef.id);

  // 2. Test /api/notify-booking email dispatch
  const bookingRes = await fetch('http://localhost:3000/api/notify-booking', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...bookingPayload,
      bookingId: docRef.id,
    }),
  });

  const bookingData = await bookingRes.json();
  console.log('Booking notification status:', bookingRes.status);
  console.log('Booking notification data:', JSON.stringify(bookingData));

  if (inquiryRes.ok && bookingRes.ok && bookingData.success) {
    console.log('\nALL VERIFICATION TESTS PASSED SUCCESSFULLY!');
  } else {
    console.error('\nTEST FAILURE DETECTED!');
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error('Test execution error:', err);
  process.exit(1);
});
