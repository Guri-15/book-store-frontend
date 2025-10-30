import { useState, useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Mail, CheckCircle, XCircle, BookOpen, ExternalLink, Loader } from "lucide-react";
import { useVerifyEmailMutation, useResendVerificationMutation } from "../hooks/auth/mutations";

export default function VerifyEmail() {
  const [status, setStatus] = useState("pending"); // pending, verifying, success, error
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const token = searchParams.get("token");
  const email = location.state?.email || "";
  
  const { loading: verifyLoading, error: verifyError, verifyEmail } = useVerifyEmailMutation();
  const { loading: resendLoading, error: resendError, resendVerification } = useResendVerificationMutation();

  useEffect(() => {
    if (token) {
      handleVerifyEmail(token);
    }
  }, [token]);

  const handleVerifyEmail = async (verificationToken) => {
    setStatus("verifying");
    try {
      await verifyEmail(verificationToken);
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  };

  const handleResendEmail = async () => {
    if (!email) {
      alert("Email address is required. Please go back to registration.");
      return;
    }
    
    try {
      await resendVerification(email);
      alert("Verification email sent successfully!");
    } catch (err) {
      alert(err.message || "Failed to send verification email. Please try again.");
    }
  };

  if (status === "verifying") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">BookChimp</h1>
          </div>

          <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <Loader className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
            
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Verifying Email...</h2>
            <p className="text-blue-600 mb-6">
              Please wait while we verify your email address.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">BookChimp</h1>
          </div>

          <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Email Verified!</h2>
            <p className="text-blue-600 mb-6">
              Your email has been successfully verified. You can now access all features of BookChimp.
            </p>

            <Link
              to="/login"
              className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg"
            >
              Continue to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">BookChimp</h1>
          </div>

          <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Verification Failed</h2>
            <p className="text-blue-600 mb-6">
              The verification link is invalid or has expired. Please request a new verification email.
            </p>

            <div className="space-y-4">
              <button
                onClick={handleResendEmail}
                disabled={resendLoading || !email}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-500 disabled:to-gray-600 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg"
              >
                {resendLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Sending...
                  </div>
                ) : (
                  "Resend Verification Email"
                )}
              </button>
              
              <Link
                to="/register"
                className="block w-full text-center text-blue-600 hover:text-blue-800 py-3 transition-colors"
              >
                Back to Registration
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
            <BookOpen className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">BookChimp</h1>
          <p className="text-blue-200">Verify your email address</p>
        </div>

        <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Mail className="w-8 h-8 text-blue-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Check Your Email</h2>
          <p className="text-blue-600 mb-6">
            We've sent a verification link to {email ? <strong>{email}</strong> : "your email address"}. 
            Click the link in the email to verify your account.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <p className="text-blue-700 text-sm mb-3">
              Can't find the email? Check your spam folder or click below to open Gmail directly.
            </p>
            <button
              onClick={() => window.open("https://mail.google.com", "_blank")}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 mr-2" />
              Open Gmail
              <ExternalLink className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleResendEmail}
              disabled={resendLoading || !email}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-500 disabled:to-gray-600 text-white py-3 rounded-2xl font-semibold transition-all duration-300"
            >
              {resendLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Sending...
                </div>
              ) : (
                "Resend Verification Email"
              )}
            </button>
            
            <Link
              to="/register"
              className="block w-full text-center text-blue-600 hover:text-blue-800 py-3 transition-colors"
            >
              Back to Registration
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}