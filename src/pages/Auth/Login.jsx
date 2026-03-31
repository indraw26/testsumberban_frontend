import { Link } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import LoginForm from './components/LoginForm';

const Login = () => {
  return (
    <AuthLayout title="Sign in to your account" subtitle="Welcome back">
      <LoginForm />

      <div className="mt-6">
        <div className="relative">
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Sign up
              </Link>
            </span>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;