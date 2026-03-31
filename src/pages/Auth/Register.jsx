import { Link } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import RegisterForm from './components/RegisterForm';

const Register = () => {
  return (
    <AuthLayout title="Create a new account" subtitle="Join us today">
      <RegisterForm />

      <div className="mt-6">
        <div className="relative">
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Log in
              </Link>
            </span>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Register;