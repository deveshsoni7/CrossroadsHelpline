import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUsers } from './features/users/usersSlice';
import UserTable from './components/UserTable';
import UserForm from './components/UserForm';
import { Plus } from 'lucide-react';

function App() {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleAddUser = () => {
    setUserToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setUserToEdit(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setUserToEdit(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">User Dashboard</h1>
          <button
            onClick={handleAddUser}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow transition duration-150 ease-in-out"
          >
            <Plus size={20} className="mr-2" />
            Add User
          </button>
        </div>

        <UserTable onEdit={handleEditUser} />

        {isModalOpen && (
          <UserForm userToEdit={userToEdit} onClose={handleCloseModal} />
        )}
      </div>
    </div>
  );
}

export default App;
