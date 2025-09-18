import { useState, useEffect } from 'react';
import { ArrowLeft, Users, Globe, Clock, Download } from 'lucide-react';
import { Button } from './ui/button';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  location: string;
  bibNumber: number;
  signupDate: string;
}

interface DashboardStats {
  totalSignups: number;
  todaySignups: number;
  countries: string[];
  recentSignups: WaitlistEntry[];
}

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-39c15382/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const data = await response.json();
      setStats(data);
      setError(null);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-39c15382/admin/export-csv`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to download CSV');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dash-waitlist-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('CSV download error:', err);
    }
  };

  const goBack = () => {
    window.location.href = window.location.pathname;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-yellow-400 text-xl">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-xl mb-4">{error}</div>
          <Button onClick={goBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Waitlist
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Button onClick={goBack} variant="ghost" className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Waitlist
            </Button>
            <h1 className="text-3xl font-bold text-yellow-400">Dash Admin Dashboard</h1>
          </div>
          <Button onClick={downloadCSV} className="bg-yellow-400 text-black hover:bg-yellow-500">
            <Download className="w-4 h-4 mr-2" />
            Download CSV
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-yellow-400 mr-3" />
              <div>
                <div className="text-2xl font-bold">{stats?.totalSignups || 0}</div>
                <div className="text-gray-400">Total Signups</div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center">
              <Clock className="w-8 h-8 text-green-400 mr-3" />
              <div>
                <div className="text-2xl font-bold">{stats?.todaySignups || 0}</div>
                <div className="text-gray-400">Today's Signups</div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center">
              <Globe className="w-8 h-8 text-blue-400 mr-3" />
              <div>
                <div className="text-2xl font-bold">{stats?.countries?.length || 0}</div>
                <div className="text-gray-400">Countries</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Signups */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-xl font-bold mb-4">Recent Signups</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2">Bib #</th>
                  <th className="text-left py-2">Name</th>
                  <th className="text-left py-2">Email</th>
                  <th className="text-left py-2">Location</th>
                  <th className="text-left py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentSignups?.map((signup) => (
                  <tr key={signup.id} className="border-b border-white/5">
                    <td className="py-2 text-yellow-400">#{signup.bibNumber}</td>
                    <td className="py-2">{signup.name}</td>
                    <td className="py-2 text-gray-400">{signup.email}</td>
                    <td className="py-2">{signup.location}</td>
                    <td className="py-2 text-gray-400">
                      {new Date(signup.signupDate).toLocaleDateString()}
                    </td>
                  </tr>
                )) || (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-gray-400">
                      No signups yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Countries List */}
        {stats?.countries && stats.countries.length > 0 && (
          <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-bold mb-4">Countries Represented</h2>
            <div className="flex flex-wrap gap-2">
              {stats.countries.map((country, index) => (
                <span 
                  key={index}
                  className="bg-yellow-400/10 text-yellow-400 px-3 py-1 rounded-full text-sm border border-yellow-400/20"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}