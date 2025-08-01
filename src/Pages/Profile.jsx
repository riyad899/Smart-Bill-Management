import React from "react";
import { useProfile } from "../context/ProfileContext";
import { UpdateButton } from "../components/UpdateButton";

const Profile = () => {
  const { user } = useProfile();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md animate-slide-up">
        <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>
        {user ? (
          <div className="flex flex-col items-center gap-4">
            <img src={user.photoURL || 'https://i.ibb.co/2kRz4Hv/default-user.png'} alt="User" className="w-20 h-20 rounded-full border" />
            <p className="text-lg font-semibold">{user.displayName || 'No Name'}</p>
            <p className="text-gray-700">{user.email}</p>
            <UpdateButton />
          </div>
        ) : (
          <p className="text-center text-gray-700">You are not logged in.</p>
        )}

      </div>
    </div>
  );
};

export default Profile;
