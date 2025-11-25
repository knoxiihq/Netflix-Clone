import Home from './Home';
import Guest from './Guest';
import { useAuthStore } from '../../store/auth.store.js';

const HomePage = () => {
  const { user } = useAuthStore();
  console.log('user', user)
  return <div>{user ? <Home /> : <Guest />}</div>;
};

export default HomePage;
