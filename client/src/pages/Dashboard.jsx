import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ChevronRight,
  MessageSquare,
  Plus,
  Users,
} from 'lucide-react';
import discussionService from '../services/discussionService';
import LoadingSpinner from '../components/LoadingSpinner';
import { truncate } from '../utils/helpers';

const statStyles = {
  blue: {
    wrapper: 'bg-blue-100',
    icon: 'text-blue-600',
  },
  green: {
    wrapper: 'bg-green-100',
    icon: 'text-green-600',
  },
  purple: {
    wrapper: 'bg-purple-100',
    icon: 'text-purple-600',
  },
};

const Dashboard = () => {
  const [discussions, setDiscussions] = useState([]);
  const [myDiscussions, setMyDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    activeToday: 0,
    participants: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [response, myResponse] = await Promise.all([
          discussionService.getDiscussions({ limit: 6 }),
          discussionService.getMyDiscussions(),
        ]);

        const recentDiscussions = response.data || [];
        setDiscussions(recentDiscussions);
        setMyDiscussions(myResponse.data || []);
        setStats({
          total: response.pagination?.total || recentDiscussions.length,
          activeToday: recentDiscussions.filter(
            (discussion) =>
              new Date(discussion.createdAt) > new Date(Date.now() - 86400000)
          ).length,
          participants: new Set(
            recentDiscussions.flatMap((discussion) =>
              discussion.participants?.map((participant) =>
                typeof participant === 'string' ? participant : participant._id
              ) || []
            )
          ).size,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Community Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Stay updated with community discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={MessageSquare}
            value={stats.total}
            label="Total Discussions"
            color="blue"
          />
          <StatCard
            icon={Activity}
            value={stats.activeToday}
            label="Active Today"
            color="green"
          />
          <StatCard
            icon={Users}
            value={stats.participants}
            label="Community Members"
            color="purple"
          />
        </div>

        {myDiscussions.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                My Discussions
              </h2>
              <Link
                to="/discussions/create"
                className="btn btn-outline flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Create New</span>
              </Link>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {myDiscussions.slice(0, 3).map((discussion) => (
                <Link
                  key={discussion._id}
                  to={`/discussions/${discussion._id}`}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 border-b last:border-b-0"
                >
                  <div className="min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {discussion.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {truncate(discussion.description, 80)}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Discussions
            </h2>
            <Link
              to="/discussions"
              className="text-primary-600 hover:underline text-sm font-medium"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {discussions.length === 0 ? (
              <div className="col-span-2 bg-white rounded-lg border border-gray-200 p-8 text-center text-gray-500">
                No discussions yet. Be the first to create one.
              </div>
            ) : (
              discussions.map((discussion) => (
                <Link
                  key={discussion._id}
                  to={`/discussions/${discussion._id}`}
                  className="card p-5 block"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {discussion.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {truncate(discussion.description, 120)}
                  </p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{discussion.participants?.length || 0} participants</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, value, label, color }) => {
  const styles = statStyles[color] || statStyles.blue;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-lg ${styles.wrapper}`}>
          <Icon className={`w-6 h-6 ${styles.icon}`} />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
