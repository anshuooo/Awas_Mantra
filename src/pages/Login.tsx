import React from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="bg-cream-gradient text-on-surface font-body-md overflow-x-hidden min-h-screen flex flex-col">
      {/* Header / TopAppBar */}
      <header className="fixed top-0 z-50 w-full px-margin-desktop py-stack-md flex justify-between items-center max-w-container-max mx-auto left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-3">
          <img
            alt="Awas Mantra Logo"
            className="h-10 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjbWsPwGQV4TrYfwwgKzyezJ6hC3iMoOjPj_ZKyjz6Qws2WGt2RBvfJ7dBtXr1Pba2CmSXyVq6AFd4zX8GZveyZqlpV4Y5JWF0sGv4pPFJNF2gQmY-fu67lTK-fjbImerSSkQmd9d-W04Kn6Xn0ebYDoq1x9zmbzdap63JVv2u_-VZHcZ7IoJL7tIo1Tz40tsX_0j13kjDi5nzGCTmJMe8FIdVp7zQcHr6Ud8o8uaF0CIjC9fHoZIuZYOOxZ5u_eHHlJdJuBTktV09"
          />
          <span className="font-headline-md text-headline-md font-bold text-on-surface">Awas Mantra</span>
        </div>
      </header>

      <main className="relative flex-grow flex items-center justify-center pt-24 pb-12 px-margin-mobile md:px-margin-desktop min-h-screen">
        {/* Background Imagery with Light Soft Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            className="w-full h-full object-cover grayscale"
            alt="A panoramic wide-angle shot of a cluster of ultra-modern glass and steel skyscrapers"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEGXlEEC6tkGsS-uP0frrTJRXGHna9L-jB_MvNE7VulZD_xL2hkU3lCEE7q3EJ_0iQgyedLroQyX3Dnl8VIq-aOF4BtY0ruiXKy76_fvQr0-TB4S3O7YdSztlYlDsVwFY4sxPAzG5Zbc2IZXMCxMuaqSl6os6Z-UM01uJRxkbZ90zJrwuhjrFTkaCNcO9bK6I-nvustLSreoCHzWWkqT1xmHWavCh-UTGktpl_dEAoNAaesMOLyvd0zZkgXAAIv6w9VDULqUFdtko5"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FDFCF9] via-[#FDFCF9]/60 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1200px] grid md:grid-cols-2 gap-gutter items-center">
          {/* Left Side: Narrative Content (Desktop Only) */}
          <div className="hidden md:flex flex-col gap-stack-lg pr-12">
            <h1 className="font-display-lg text-display-lg">
              <span className="gold-gradient">Luxury Real Estate Redefined</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[480px]">
              Experience the pinnacle of property development with Awas Mantra. We create legacies through premium architecture and elite networking opportunities.
            </p>
            <div className="flex gap-4 mt-4">
              <div className="glass-card inner-stroke p-4 rounded-xl flex flex-col gap-1 w-32 border-black/5 shadow-sm">
                <span className="text-primary font-bold text-headline-md">Elite</span>
                <span className="text-label-sm font-label-sm text-text-muted">Standards</span>
              </div>
              <div className="glass-card inner-stroke p-4 rounded-xl flex flex-col gap-1 w-32 border-black/5 shadow-sm">
                <span className="text-secondary font-bold text-headline-md">Global</span>
                <span className="text-label-sm font-label-sm text-text-muted">Portfolio</span>
              </div>
            </div>
          </div>

          {/* Right Side: Login Card */}
          <div className="flex justify-center md:justify-end">
            <div className="glass-card inner-stroke w-full max-w-[440px] p-stack-lg rounded-[24px] flex flex-col gap-stack-lg">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline-lg text-headline-lg text-on-surface">Welcome Back</h2>
                <p className="text-on-surface-variant font-body-md">Login to your private concierge dashboard.</p>
              </div>

              {/* Login Form */}
              <form className="flex flex-col gap-stack-md" onSubmit={(e) => e.preventDefault()}>
                {/* Input 1 */}
                <div className="relative group">
                  <input
                    className="w-full bg-transparent border-b border-black/10 px-0 py-3 text-on-surface focus:outline-none focus:border-primary transition-all duration-300 peer"
                    id="identifier"
                    placeholder=" "
                    type="text"
                  />
                  <label
                    className="absolute left-0 top-3 text-text-muted transition-all duration-300 pointer-events-none font-label-sm text-label-sm"
                    htmlFor="identifier"
                  >
                    EMAIL OR MOBILE NUMBER
                  </label>
                </div>

                {/* Input 2 */}
                <div className="relative group">
                  <input
                    className="w-full bg-transparent border-b border-black/10 px-0 py-3 text-on-surface focus:outline-none focus:border-primary transition-all duration-300 peer"
                    id="password"
                    placeholder=" "
                    type="password"
                  />
                  <label
                    className="absolute left-0 top-3 text-text-muted transition-all duration-300 pointer-events-none font-label-sm text-label-sm"
                    htmlFor="password"
                  >
                    PASSWORD
                  </label>
                  <button className="absolute right-0 top-3 text-text-muted hover:text-on-surface transition-colors" type="button">
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-black/20 bg-transparent text-primary focus:ring-primary focus:ring-offset-0" type="checkbox" />
                    <span className="text-label-sm font-label-sm text-text-muted group-hover:text-on-surface transition-colors">Remember Me</span>
                  </label>
                  <a className="text-label-sm font-label-sm text-secondary hover:opacity-80 transition-colors" href="#">Forgot Password?</a>
                </div>

                <button className="gold-btn-gradient w-full py-4 rounded-xl text-on-primary font-bold mt-4 hover:opacity-90 active:scale-95 transition-all duration-200 shadow-md">
                  Log In
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 py-2">
                <div className="h-[1px] flex-grow bg-black/5"></div>
                <span className="text-label-sm font-label-sm text-text-muted">OR CONTINUE WITH</span>
                <div className="h-[1px] flex-grow bg-black/5"></div>
              </div>

              {/* Social Login */}


              <p className="text-center text-label-sm font-label-sm text-text-muted mt-2">
                Don’t have an account?
                <Link className="text-secondary font-bold hover:underline ml-1" to="/register">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-stack-lg px-margin-desktop flex flex-col md:flex-row justify-center items-center gap-stack-md text-text-muted font-label-sm text-label-sm z-10">
        <span className="font-semibold text-on-surface">Awas Mantra 2024</span>
        <span className="hidden md:inline text-black/10">•</span>
        <div className="flex gap-gutter">
          <a className="hover:text-secondary transition-colors duration-200" href="#">Privacy Policy</a>
          <a className="hover:text-secondary transition-colors duration-200" href="#">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
};

export default Login;
