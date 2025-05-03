import { useAuth } from '@/components/authProvider';

export default function InternDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Intern Dashboard</h1>
      <p>Welcome, {user?.email}</p>
    </div>
  );
}
