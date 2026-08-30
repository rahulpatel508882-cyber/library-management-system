import React, { useState, useEffect } from 'react';
import ClientApp from './CLIENT/ClientApp';
import AdminAPP from './ADMIN/AdminAPP';
import { backend_server } from './main';
import axios from 'axios';
import { Toaster } from 'react-hot-toast';

const App = () => {
  const UPDATE_BOOK_FINE = `${backend_server}/api/v1/checkbookreturn`;
  const [userType, setUserType] = useState('');

  useEffect(() => {
   const syncUserSession = async () => {
     try {
       await axios.get(UPDATE_BOOK_FINE);
     } catch (error) {
       console.warn('Unable to refresh book charges:', error.message);
     }

     const storedUserType = localStorage.getItem('userType');
     setUserType(storedUserType || '');
   };

   syncUserSession();
  }, [UPDATE_BOOK_FINE]);

  const appTheme =
   userType === 'admin_user'
     ? 'bg-slate-950 text-slate-100'
     : 'bg-gradient-to-br from-sky-50 via-white to-indigo-100 text-slate-800';

  return (
   <div className={`${appTheme} min-h-screen transition-colors duration-500`}>
     <Toaster
       position="top-right"
       toastOptions={{
         style: {
           borderRadius: '12px',
           background: userType === 'admin_user' ? '#0f172a' : '#ffffff',
           color: userType === 'admin_user' ? '#f8fafc' : '#0f172a',
           boxShadow: '0 10px 30px rgba(15, 23, 42, 0.12)',
         },
       }}
     />
     {userType === 'admin_user' ? <AdminAPP /> : <ClientApp />}
   </div>
  );
};

export default App;
