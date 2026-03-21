import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
        <div className="grid min-h-screen lg:grid-cols-2">
          
          {/* LEFT SIDE (Image / Branding) */}
          <div className="hidden lg:block relative">
            <img
              src="/Background.jpg"
              alt="Background"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0" />
    
            <div className="relative z-10 p-12 text-black">
              <h1 className="text-4xl font-bold">Reform Your Money</h1>
              <p className="mt-4 text-lg">
                Manage your expenses and track your money easily.
              </p>
            </div>
          </div>
    
          {/* RIGHT SIDE (Auth) */}
          <div className="flex items-center justify-center p-6">
            <SignIn
              forceRedirectUrl="/dashboard"
              fallbackRedirectUrl="/dashboard"
            />
          </div>
    
        </div>
      );
    }
