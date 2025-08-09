import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoadingSpinner from "./components/LoadingSpinner";

// Lazy load pages for better performance
const HomePage = React.lazy(() => import("./pages/HomePage"));
const JobsPage = React.lazy(() => import("./pages/JobsPage"));
const JobDetailPage = React.lazy(() => import("./pages/JobDetailPage"));
const SustainabilityPage = React.lazy(
  () => import("./pages/SustainabilityPage")
);
const AboutPage = React.lazy(() => import("./pages/AboutPage"));
const PostJobPage = React.lazy(() => import("./pages/PostJobPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-green-900">
          <Header />
          <main className="flex-1">
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/jobs" element={<JobsPage />} />
                <Route path="/jobs/:id" element={<JobDetailPage />} />
                <Route
                  path="/sustainability"
                  element={<SustainabilityPage />}
                />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/post-job" element={<PostJobPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
