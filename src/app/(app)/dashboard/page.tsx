import Link from 'next/link';

export default function DashboardRedirect() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <p>This page has moved. Please go to the new dashboard.</p>
      <Link href="/" className="text-blue-500 underline">Go to Dashboard</Link>
    </div>
  );
}
