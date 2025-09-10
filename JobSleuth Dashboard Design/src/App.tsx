import { Header } from "./components/Header";
import { SearchBar } from "./components/SearchBar";
import { FilterSidebar } from "./components/FilterSidebar";
import { JobFeed } from "./components/JobFeed";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 dark">
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Filter Sidebar */}
        <FilterSidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Search Bar */}
          <div className="p-6 pb-0">
            <SearchBar />
          </div>
          
          {/* Job Feed */}
          <JobFeed />
        </div>
      </div>
    </div>
  );
}