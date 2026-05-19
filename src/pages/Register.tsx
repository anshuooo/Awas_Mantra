import React from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen selection:bg-primary selection:text-on-primary overflow-x-hidden bg-mesh">
      <main className="relative min-h-screen flex flex-col md:flex-row overflow-hidden">
        {/* Left Side: Visual/Hero */}
        <section className="relative hidden md:flex md:w-5/12 lg:w-1/2 min-h-screen items-center justify-center overflow-hidden bg-surface-container-low">
          <div className="absolute inset-0 z-0">
            <img
              alt="Modern Architecture"
              className="w-full h-full object-cover opacity-30 grayscale"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBliFoAbE50BrFq1hwwu6AZxCm7Rs5a5n5g5wIDu-JYfBeh-5RJ5f7yEy2r31qbD-kplq3mISoH5TV63hJwcJKr5JBWfq9JcBdSeSamylnDggpzIl1rq_sqcDAmdK29qCdIs_1aMuX1dfkHv6zNa7URxx513K8OCIcGbJraCJe3U7Ql3LviXvfoMThXBsvTZukr7Qdd825iUvCLLqQp_GIcSXXiJdGj4fliXaZpRIsnMTunOOELJMw9QfeO8qFI3bi3VbBaGKgRD7Y1"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 px-margin-desktop space-y-stack-lg max-w-xl">
            <div className="flex items-center gap-stack-sm mb-stack-lg">
              <img
                alt="Awas Mantra Logo"
                className="h-16 w-auto object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjbWsPwGQV4TrYfwwgKzyezJ6hC3iMoOjPj_ZKyjz6Qws2WGt2RBvfJ7dBtXr1Pba2CmSXyVq6AFd4zX8GZveyZqlpV4Y5JWF0sGv4pPFJNF2gQmY-fu67lTK-fjbImerSSkQmd9d-W04Kn6Xn0ebYDoq1x9zmbzdap63JVv2u_-VZHcZ7IoJL7tIo1Tz40tsX_0j13kjDi5nzGCTmJMe8FIdVp7zQcHr6Ud8o8uaF0CIjC9fHoZIuZYOOxZ5u_eHHlJdJuBTktV09"
              />
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface">Building Spaces, Creating Legacies.</h1>
            <p className="font-body-lg text-body-lg text-text-muted">Join the most prestigious real estate network at Awas Mantra Developers. Where premium properties meet elite professionals.</p>
            <div className="grid grid-cols-2 gap-gutter pt-stack-lg">
              <div className="glass-panel p-stack-md rounded-xl">
                <div className="text-primary font-bold text-headline-md">12%</div>
                <div className="text-label-sm font-label-sm text-text-muted uppercase tracking-wider">Annual Growth</div>
              </div>
              <div className="glass-panel p-stack-md rounded-xl">
                <div className="text-primary font-bold text-headline-md">15k+</div>
                <div className="text-label-sm font-label-sm text-text-muted uppercase tracking-wider">Luxury Partners</div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Registration Form */}
        <section className="flex-1 flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop bg-background">
          <div className="w-full max-w-lg space-y-stack-lg custom-scrollbar max-h-screen overflow-y-auto py-stack-lg px-2">
            {/* Mobile Logo */}
            <div className="flex items-center justify-center md:hidden mb-stack-lg">
              <img
                alt="Awas Mantra Logo"
                className="h-12 w-auto object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjbWsPwGQV4TrYfwwgKzyezJ6hC3iMoOjPj_ZKyjz6Qws2WGt2RBvfJ7dBtXr1Pba2CmSXyVq6AFd4zX8GZveyZqlpV4Y5JWF0sGv4pPFJNF2gQmY-fu67lTK-fjbImerSSkQmd9d-W04Kn6Xn0ebYDoq1x9zmbzdap63JVv2u_-VZHcZ7IoJL7tIo1Tz40tsX_0j13kjDi5nzGCTmJMe8FIdVp7zQcHr6Ud8o8uaF0CIjC9fHoZIuZYOOxZ5u_eHHlJdJuBTktV09"
              />
            </div>

            <div className="space-y-2">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Create Your Account</h2>
              <p className="font-body-md text-body-md text-text-muted">Enter your details to join our exclusive developer network.</p>
            </div>

            <form className="space-y-stack-md" onSubmit={(e) => e.preventDefault()}>
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                <div className="space-y-2 group">
                  <label className="font-label-sm text-label-sm text-on-surface-variant group-focus-within:text-primary transition-colors">Full Name</label>
                  <div className="relative neon-glow transition-all duration-300 rounded-lg">
                    <input className="w-full bg-surface border-outline-variant rounded-lg py-3 px-4 focus:ring-0 focus:border-primary text-on-surface placeholder:text-text-muted/40 transition-all shadow-sm" placeholder="John Doe" type="text" />
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="font-label-sm text-label-sm text-on-surface-variant group-focus-within:text-primary transition-colors">Email Address</label>
                  <div className="relative neon-glow transition-all duration-300 rounded-lg">
                    <input className="w-full bg-surface border-outline-variant rounded-lg py-3 px-4 focus:ring-0 focus:border-primary text-on-surface placeholder:text-text-muted/40 transition-all shadow-sm" placeholder="john@awasmantra.com" type="email" />
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-2 group">
                <label className="font-label-sm text-label-sm text-on-surface-variant group-focus-within:text-primary transition-colors">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="relative min-w-[100px] bg-surface border border-outline-variant rounded-lg shadow-sm">
                    <select className="w-full bg-transparent border-none py-3 px-4 text-on-surface focus:ring-0 text-sm">
                      <option>+1 US</option>
                      <option>+44 UK</option>
                      <option>+91 IN</option>
                      <option>+971 UAE</option>
                    </select>
                  </div>
                  <div className="flex-1 relative neon-glow transition-all duration-300 rounded-lg">
                    <input className="w-full bg-surface border-outline-variant rounded-lg py-3 px-4 focus:ring-0 focus:border-primary text-on-surface placeholder:text-text-muted/40 transition-all shadow-sm" placeholder="000 000 0000" type="tel" />
                  </div>
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2">
                <label className="font-label-sm text-label-sm text-on-surface-variant">Account Type</label>
                <div className="grid grid-cols-2 gap-stack-md">
                  <label className="relative cursor-pointer group">
                    <input defaultChecked className="peer sr-only" name="role" type="radio" />
                    <div className="glass-panel p-stack-md rounded-xl text-center border-outline-variant peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:bg-white shadow-sm">
                      <span className="material-symbols-outlined block mb-1 text-on-surface-variant peer-checked:text-primary">person</span>
                      <span className="font-label-sm text-label-sm text-on-surface">Investor</span>
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" name="role" type="radio" />
                    <div className="glass-panel p-stack-md rounded-xl text-center border-outline-variant peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:bg-white shadow-sm">
                      <span className="material-symbols-outlined block mb-1 text-on-surface-variant peer-checked:text-primary">badge</span>
                      <span className="font-label-sm text-label-sm text-on-surface">Agent</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Passwords */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                <div className="space-y-2 group">
                  <label className="font-label-sm text-label-sm text-on-surface-variant group-focus-within:text-primary transition-colors">Password</label>
                  <div className="relative neon-glow transition-all duration-300 rounded-lg">
                    <input className="w-full bg-surface border-outline-variant rounded-lg py-3 px-4 focus:ring-0 focus:border-primary text-on-surface placeholder:text-text-muted/40 transition-all shadow-sm" placeholder="••••••••" type="password" />
                  </div>
                  {/* Strength Indicator */}
                  <div className="flex gap-1 h-1 w-full mt-1">
                    <div className="h-full flex-1 gold-gradient-bg rounded-full"></div>
                    <div className="h-full flex-1 gold-gradient-bg rounded-full"></div>
                    <div className="h-full flex-1 bg-surface-container rounded-full"></div>
                    <div className="h-full flex-1 bg-surface-container rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="font-label-sm text-label-sm text-on-surface-variant group-focus-within:text-primary transition-colors">Confirm Password</label>
                  <div className="relative neon-glow transition-all duration-300 rounded-lg">
                    <input className="w-full bg-surface border-outline-variant rounded-lg py-3 px-4 focus:ring-0 focus:border-primary text-on-surface placeholder:text-text-muted/40 transition-all shadow-sm" placeholder="••••••••" type="password" />
                  </div>
                </div>
              </div>

              {/* Referral Code */}
              <div className="space-y-2 group">
                <label className="font-label-sm text-label-sm text-on-surface-variant group-focus-within:text-primary transition-colors">Referral Code (Optional)</label>
                <div className="relative neon-glow transition-all duration-300 rounded-lg">
                  <input className="w-full bg-surface border-outline-variant rounded-lg py-3 px-4 focus:ring-0 focus:border-primary text-on-surface placeholder:text-text-muted/40 transition-all font-mono tracking-widest shadow-sm" placeholder="MANTRA-2024" type="text" />
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3 py-2">
                <input className="mt-1 rounded border-outline-variant bg-surface text-primary focus:ring-primary focus:ring-offset-background transition-all" id="terms" type="checkbox" />
                <label className="font-body-md text-sm text-text-muted" htmlFor="terms">
                  I agree to the <a className="text-primary font-bold hover:underline" href="#">Terms of Service</a> and <a className="text-primary font-bold hover:underline" href="#">Privacy Policy</a>.
                </label>
              </div>

              {/* CTA */}
              <button className="w-full gold-gradient-bg text-on-primary font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-lg shadow-primary/10 flex items-center justify-center gap-2" type="submit">
                <span>Create Account</span>
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
            </form>

            <div className="relative py-4 flex items-center gap-4">
              <div className="flex-1 h-px bg-border-glass"></div>
              <span className="font-label-sm text-label-sm text-text-muted uppercase">or register with</span>
              <div className="flex-1 h-px bg-border-glass"></div>
            </div>

            <div className="flex flex-col gap-stack-md">

              <p className="text-center font-body-md text-text-muted">
                Already have an account?
                <Link className="text-primary font-bold hover:underline transition-all ml-1" to="/login">Login</Link>
              </p>
            </div>

            <footer className="pt-stack-lg flex flex-wrap justify-center gap-gutter text-text-muted font-label-sm text-label-sm border-t border-border-glass mt-stack-lg">
              <span>© Awas Mantra Developers</span>
              <a className="hover:text-primary transition-colors" href="#">Privacy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms</a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Register;
