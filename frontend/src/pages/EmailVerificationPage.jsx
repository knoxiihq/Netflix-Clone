import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Loader } from 'lucide-react';

import Logo from '../components/SiteLogo';
import MotionDiv from '../components/MotionDiv';
import { useAuthStore } from '../store/auth.store.js';
import MotionButton from '../components/MotionButton.jsx';

const EmailVerificationPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token'); // token from URL
  const { setUser } = useAuthStore();

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        toast.error('Invalid verification link');
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/v1/account/verify/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || 'Email verification failed');
        console.log('data', data)
        setUser(data?.user);
        toast.success('Email verified successfully!');
        navigate('/');
      } catch (error) {
        toast.error(error.message);
        setIsLoading(false);
      }
    };

    verifyEmail();
  }, [token, navigate, setUser]);

  return (
    <div className="w-full h-full min-h-screen hero-bg flex flex-col items-center justify-center">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Logo />
      </header>
      <MotionDiv className="flex items-center justify-center mt-12 mx-3">
        <div className="w-full max-w-md px-16 py-10 space-y-6 bg-black/70 rounded-lg shadow-md text-center">
          {isLoading ? (
            <>
              <Loader className="size-6 animate-spin mx-auto mb-4" />
              <p className="text-white text-lg">Verifying your email...</p>
            </>
          ) : (
            <>
              <p className="text-red-500 font-semibold">Verification failed. Please try again.</p>
              <MotionButton onClick={() => navigate('/')}>Go Back Home</MotionButton>
            </>
          )}
        </div>
      </MotionDiv>
    </div>
  );
};

export default EmailVerificationPage;
