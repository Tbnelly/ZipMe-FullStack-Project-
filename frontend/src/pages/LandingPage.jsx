import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800">
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center min-h-[80vh] text-center px-4 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Your Links,{" "}
            <span className="text-purple-300">All in One Place</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto mb-8">
            Create your personalized mini-website for all your links. Clean,
            modern, and fully customizable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/signup"
              className="bg-white text-purple-900 px-8 py-4 rounded-xl font-semibold hover:bg-purple-100 transition-all duration-200 shadow-lg"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
            Why Choose ZipMe?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-purple-200">
                Create your page in seconds. No coding required. Just add your
                links and go live instantly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Fully Customizable
              </h3>
              <p className="text-purple-200">
                Personalize your page with themes, colors, and custom branding
                that matches your style.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Track Analytics
              </h3>
              <p className="text-purple-200">
                See who's clicking your links with detailed analytics and
                insights on your audience.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 text-center relative z-10">
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of creators, influencers, and businesses already
            using ZipMe.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-purple-900 px-10 py-4 rounded-xl font-semibold hover:bg-purple-100 transition-all duration-200 shadow-lg text-lg"
          >
            Create Your Page Now
          </Link>
        </div>
      </div>

      {/* SVG Wave at bottom */}
      <svg
        className="absolute bottom-0 w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#000b76"
          fillOpacity="1"
          d="M0,320L10,288C20,256,40,192,60,138.7C80,85,100,43,120,69.3C140,96,160,192,180,202.7C200,213,220,139,240,106.7C260,75,280,85,300,80C320,75,340,53,360,64C380,75,400,117,420,154.7C440,192,460,224,480,240C500,256,520,256,540,229.3C560,203,580,149,600,154.7C620,160,640,224,660,234.7C680,245,700,203,720,165.3C740,128,760,96,780,101.3C800,107,820,149,840,186.7C860,224,880,256,900,272C920,288,940,288,960,266.7C980,245,1000,203,1020,160C1040,117,1060,75,1080,74.7C1100,75,1120,117,1140,154.7C1160,192,1180,224,1200,202.7C1220,181,1240,107,1260,69.3C1280,32,1300,32,1320,53.3C1340,75,1360,117,1380,144C1400,171,1420,181,1430,186.7L1440,192L1440,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
