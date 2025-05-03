import { useAuth } from '@/components/authProvider';

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.email}</p>
    </div>
  );
}
