import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";
import RiskMeter from "../components/RiskMeter";
import API from "../services/api";

function Home() {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const analyzeInternship = async () => {
    if (!text.trim()) {
      alert("Please paste an internship description or URL.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/analyze", {
        text,
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Backend connection failed.");
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <Hero />

      {/* Analyze Section */}
      <section className="py-16 px-6 bg-gradient-to-b from-slate-50 to-slate-100">
        <div className="max-w-5xl mx-auto">

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-200">

            <h2 className="text-3xl font-bold text-center mb-3">
              Analyze Internship
            </h2>

            <p className="text-center text-gray-600 mb-6">
              Paste an internship description or internship URL and let AI
              analyze it for scam indicators.
            </p>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste an internship description or internship URL (Internshala, LinkedIn, company website)..."
              className="w-full h-56 p-5 border rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-200"
            />

            <button
              onClick={analyzeInternship}
              disabled={loading}
              className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-semibold text-lg hover:scale-[1.02] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Analyzing..." : "Analyze with AI"}
            </button>

          </div>

          {/* Loading */}
          {loading && (
            <div className="mt-8 bg-white rounded-3xl shadow-xl p-8 text-center animate-pulse">

              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>

              <h2 className="text-2xl font-bold text-blue-600">
                🤖 AI is analyzing the internship...
              </h2>

              <p className="mt-3 text-gray-600">
                Checking for scam patterns, payment requests,
                company legitimacy and suspicious recruitment practices.
              </p>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-6 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full animate-pulse w-3/4"></div>
              </div>

            </div>
          )}

          {/* Results */}
          {result && (
            <>
              <div className="grid md:grid-cols-3 gap-6 mt-10">

                {/* Risk Meter */}
                <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-center items-center">
                  <RiskMeter score={result.riskScore} />
                </div>

                {/* AI Verdict */}
                <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

                  <h3 className="text-gray-500 font-semibold mb-4">
                    AI Verdict
                  </h3>

                  {result.riskScore <= 30 && (
                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-5 py-3 rounded-full font-bold text-lg">
                      🟢 Safe Internship
                    </div>
                  )}

                  {result.riskScore > 30 && result.riskScore < 70 && (
                    <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-5 py-3 rounded-full font-bold text-lg">
                      🟡 Needs Caution
                    </div>
                  )}

                  {result.riskScore >= 70 && (
                    <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-5 py-3 rounded-full font-bold text-lg">
                      🔴 Potential Scam
                    </div>
                  )}

                </div>

                {/* Recommendation */}
                <div className="bg-white rounded-2xl shadow-lg p-6">

                  <h3 className="text-gray-500 font-semibold text-center">
                    Recommendation
                  </h3>

                  <div className="mt-5 text-center text-lg">

                    {result.riskScore <= 30 && (
                      <p className="text-green-600 font-semibold">
                        👍 {result.recommendation}
                      </p>
                    )}

                    {result.riskScore > 30 && result.riskScore < 70 && (
                      <p className="text-yellow-600 font-semibold">
                        ⚠️ {result.recommendation}
                      </p>
                    )}

                    {result.riskScore >= 70 && (
                      <p className="text-red-600 font-semibold">
                        🚫 {result.recommendation}
                      </p>
                    )}

                  </div>

                </div>

              </div>
             <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
  <h3 className="text-gray-500 font-semibold">
    AI Confidence
  </h3>

  <p className="text-5xl font-bold text-blue-600 mt-4">
    {result.confidence ?? 90}%
  </p>

  <p className="text-gray-500 mt-2">
    Confidence Level
  </p>
</div>

              {/* Red Flags */}
              <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">

                <h3 className="text-xl font-bold mb-4">
                  🚩 Red Flags
                </h3>

                {result.redFlags?.length === 0 ? (
                  <p className="text-green-600 font-semibold">
                    ✅ No major red flags detected.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-3">

                    {result.redFlags.map((flag, index) => (
                      <span
                        key={index}
                        className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-medium"
                      >
                        🚩 {flag}
                      </span>
                    ))}

                  </div>
                )}

              </div>

              {/* AI Explanation */}
              {result.explanation && (
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">

                  <h3 className="text-xl font-bold text-blue-700 mb-3">
                    🤖 AI Explanation
                  </h3>

                  <p className="text-gray-700 leading-relaxed">
                    {result.explanation}
                    
                  </p>

                </div>
              )}

            </>
          )}

        </div>
      </section>

      <Features />

      <Footer />
    </>
  );
}

export default Home;