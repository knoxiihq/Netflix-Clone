import { useNavigate } from 'react-router-dom';
import Logo from '../components/SiteLogo';
import MotionDiv from '../components/MotionDiv';
import MotionButton from '../components/MotionButton';

const CheckEmailPage = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full min-h-screen hero-bg flex flex-col items-center justify-center">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Logo />
      </header>
      <MotionDiv className="flex items-center justify-center mt-12 mx-3">
        <div className="w-full max-w-md px-16 py-10 space-y-6 bg-black/70 rounded-lg shadow-md text-center">
          <h1 className="text-white text-3xl font-bold mb-4">Check Your Email</h1>
          <p className="text-gray-300 mb-6">
            We have sent a verification link to your email. Please open it to verify your account.
          </p>
          <MotionButton onClick={() => navigate('/')}>
            Go Back Home
          </MotionButton>
        </div>
      </MotionDiv>
    </div>
  );
};

export default CheckEmailPage;
