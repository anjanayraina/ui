import { JobCard } from "./JobCard";
import { ScrollArea } from "./ui/scroll-area";

// Mock job data
const mockJobs = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "Remote",
    salary: "$120k - $150k",
    type: "Full-time",
    experience: "Senior",
    posted: "2 hours ago",
    tags: ["React", "TypeScript", "Next.js", "Tailwind"],
    source: "LinkedIn",
    sourceIcon: "Li",
    companyLogo: "https://images.unsplash.com/photo-1661347998648-79ad2d81bf26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGxvZ29zfGVufDF8fHx8MTc1NzQwMDM3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isLiked: true,
    isSaved: false
  },
  {
    id: "2",
    title: "Full Stack Engineer",
    company: "Innovate Labs",
    location: "San Francisco, CA",
    salary: "$140k - $180k",
    type: "Full-time",
    experience: "Mid-Senior",
    posted: "4 hours ago",
    tags: ["Python", "React", "PostgreSQL", "AWS"],
    source: "AngelList",
    sourceIcon: "AL",
    companyLogo: "https://images.unsplash.com/photo-1643881079052-11e752e3ae16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwb2ZmaWNlfGVufDF8fHx8MTc1NzUwMzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isLiked: false,
    isSaved: true
  },
  {
    id: "3",
    title: "DevOps Engineer",
    company: "CloudScale",
    location: "Remote (US)",
    salary: "$130k - $160k",
    type: "Full-time",
    experience: "Senior",
    posted: "1 day ago",
    tags: ["Docker", "Kubernetes", "AWS", "Terraform"],
    source: "Indeed",
    sourceIcon: "In",
    companyLogo: "https://images.unsplash.com/photo-1697295774731-f29bd48664ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwY29tcGFueSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc1NzUwMzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isLiked: false,
    isSaved: false
  },
  {
    id: "4",
    title: "Product Engineer",
    company: "Startup Inc",
    location: "New York, NY",
    salary: "$110k - $140k",
    type: "Full-time",
    experience: "Mid Level",
    posted: "2 days ago",
    tags: ["React", "Node.js", "GraphQL", "MongoDB"],
    source: "YC Jobs",
    sourceIcon: "YC",
    companyLogo: "https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzQ4MjY2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isLiked: true,
    isSaved: true
  },
  {
    id: "5",
    title: "Machine Learning Engineer",
    company: "AI Dynamics",
    location: "Remote",
    salary: "$150k - $200k",
    type: "Full-time",
    experience: "Senior",
    posted: "3 days ago",
    tags: ["Python", "TensorFlow", "PyTorch", "MLOps"],
    source: "Glassdoor",
    sourceIcon: "GD",
    companyLogo: "https://images.unsplash.com/photo-1661347998648-79ad2d81bf26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGxvZ29zfGVufDF8fHx8MTc1NzQwMDM3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isLiked: false,
    isSaved: false
  },
  {
    id: "6",
    title: "Backend Developer",
    company: "DataFlow Systems",
    location: "Austin, TX",
    salary: "$100k - $130k",
    type: "Full-time",
    experience: "Mid Level",
    posted: "1 week ago",
    tags: ["Java", "Spring Boot", "MySQL", "Redis"],
    source: "Stack Overflow",
    sourceIcon: "SO",
    companyLogo: "https://images.unsplash.com/photo-1643881079052-11e752e3ae16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwb2ZmaWNlfGVufDF8fHx8MTc1NzUwMzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isLiked: false,
    isSaved: false
  }
];

export function JobFeed() {
  return (
    <div className="flex-1 p-6">
      {/* Feed Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-semibold">Job Opportunities</h2>
          <p className="text-slate-400 text-sm">{mockJobs.length} jobs found • Updated 5 minutes ago</p>
        </div>
        <div className="flex items-center space-x-2">
          <select className="bg-slate-800 border border-slate-700 text-white text-sm rounded px-3 py-1.5 focus:border-blue-500 focus:outline-none">
            <option>Most Recent</option>
            <option>Salary: High to Low</option>
            <option>Salary: Low to High</option>
            <option>Most Relevant</option>
          </select>
        </div>
      </div>

      {/* Job Cards */}
      <ScrollArea className="h-[calc(100vh-200px)]">
        <div className="space-y-4 pr-4">
          {mockJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}