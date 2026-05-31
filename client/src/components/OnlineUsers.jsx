import React from 'react';
import { Users, Circle } from 'lucide-react';
import { getInitials, getAvatarColor } from '../utils/helpers';

/**
 * Online Users Component
 * Displays list of online users in the chat room
 */
const OnlineUsers = ({ users = [], roomUsers = [] }) => {
  return (
    <div className="bg-white border-l border-gray-200 w-64 hidden lg:block">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Online Users</h3>
          <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">
            {users.length}
          </span>
        </div>
      </div>

      <div className="p-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        {users.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No users online</p>
          </div>
        ) : (
          <div className="space-y-1">
            {users.map((user, index) => (
              <div
                key={user.userId || index}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50"
              >
                <div className="relative">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                      getAvatarColor(user.username)
                    }`}
                  >
                    {getInitials(user.username)}
                  </div>
                  <Circle className="absolute -bottom-0.5 -right-0.5 w-3 h-3 text-green-500 fill-green-500 bg-white rounded-full" />
                </div>
                <span className="text-sm text-gray-700 truncate">
                  {user.username}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OnlineUsers;