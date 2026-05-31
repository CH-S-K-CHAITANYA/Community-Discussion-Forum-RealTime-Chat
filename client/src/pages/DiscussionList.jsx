import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Plus, Search } from 'lucide-react';
import discussionService from '../services/discussionService';
import DiscussionCard from '../components/DiscussionCard';
import LoadingSpinner from '../components/LoadingSpinner';

const categories = [
  'all',
  'general',
  'technology',
  'programming',
  'design',
  'business',
  'education',
  'entertainment',
  'sports',
  'science',
  'other',
];

const DiscussionList = () => {
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchDiscussions();
    }, 250);

    return () => clearTimeout(timeout);
  }, [search, category]);

  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const response = await discussionService.getDiscussions({
        search,
        category,
        limit: 20,
      });
      setDiscussions(response.data || []);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching discussions:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Discussions</h1>
            <p className="text-gray-600 mt-1">
              Browse topics and join active community conversations.
            </p>
          </div>
          <Link
            to="/discussions/create"
            className="btn btn-primary inline-flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create Discussion</span>
          </Link>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="grid gap-4 md:grid-cols-[1fr_220px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search discussions..."
                className="input pl-10"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="input pl-10 capitalize"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === 'all' ? 'All categories' : item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : discussions.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-10 text-center">
            <h2 className="text-lg font-semibold text-gray-900">
              No discussions found
            </h2>
            <p className="text-gray-600 mt-2">
              Try another search term or create the first discussion.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 lg:grid-cols-2">
              {discussions.map((discussion) => (
                <DiscussionCard key={discussion._id} discussion={discussion} />
              ))}
            </div>
            {pagination && (
              <p className="text-sm text-gray-500 mt-6">
                Showing {discussions.length} of {pagination.total} discussions.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DiscussionList;
