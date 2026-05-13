import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Loader2, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleSendOTP = useCallback(() => {
    if (phone.length < 10) return;
    setLoading(true);
    // Simulate OTP send
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      setResendTimer(30);
      const interval = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) { clearInterval(interval); return 0; }
          return prev - 1;
        });
      }, 1000);
    }, 1200);
  }, [phone]);

  const handleOtpChange = useCallback((index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits entered
    if (newOtp.every(d => d !== '')) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/');
      }, 1000);
    }
  }, [otp, navigate]);

  const handleOtpKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }, [otp]);

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-brand">
          <div className="login-logo"><Stethoscope size={36} /></div>
          <h1>Medi<span>Seek</span></h1>
          <p>সঠিক ডাক্তার খুঁজুন, সঠিক সময়ে</p>
        </div>

        <div className="login-card">
          {step === 'phone' ? (
            <>
              <h2>Login with Phone</h2>
              <p>আপনার ফোন নম্বর দিয়ে শুরু করুন</p>

              <div className="phone-input-row">
                <input
                  className="phone-prefix"
                  value="+880"
                  readOnly
                  aria-label="Country code"
                />
                <input
                  className="input"
                  type="tel"
                  placeholder="1XXXXXXXXX"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  id="phone-input"
                  autoFocus
                  aria-label="Phone number"
                />
              </div>

              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                onClick={handleSendOTP}
                disabled={phone.length < 10 || loading}
                id="send-otp-btn"
              >
                {loading ? (
                  <><Loader2 size={16} className="spin-icon" /> Sending OTP...</>
                ) : (
                  <>Send OTP <ArrowRight size={16} style={{ verticalAlign: 'middle', marginLeft: 4 }} /></>
                )}
              </button>
            </>
          ) : (
            <div className="otp-section">
              <h2>Enter OTP</h2>
              <p>
                +880 {phone} নম্বরে কোড পাঠানো হয়েছে
              </p>

              <div className="otp-inputs">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={el => { otpRefs.current[i] = el; }}
                    className={`otp-digit ${digit ? 'filled' : ''}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    id={`otp-digit-${i}`}
                    autoFocus={i === 0}
                    aria-label={`OTP digit ${i + 1}`}
                  />
                ))}
              </div>

              {loading && (
                <p style={{ textAlign: 'center', color: 'var(--primary)', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <CheckCircle size={16} /> Verifying...
                </p>
              )}

              <div className="resend-row">
                <span>Didn't receive code?</span>
                <button
                  disabled={resendTimer > 0}
                  onClick={() => {
                    setResendTimer(30);
                    const interval = setInterval(() => {
                      setResendTimer(prev => {
                        if (prev <= 1) { clearInterval(interval); return 0; }
                        return prev - 1;
                      });
                    }, 1000);
                  }}
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend'}
                </button>
              </div>

              <div className="login-divider">or</div>

              <button
                className="btn btn-ghost"
                style={{ width: '100%' }}
                onClick={() => { setStep('phone'); setOtp(['', '', '', '', '', '']); }}
                id="change-number-btn"
              >
                <ArrowLeft size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Change Number
              </button>
            </div>
          )}

          <div className="login-footer">
            By continuing, you agree to MediSeek's Terms of Service and Privacy Policy
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
