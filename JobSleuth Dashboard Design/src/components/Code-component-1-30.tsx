import { Heart, Bookmark, MapPin, DollarSign, Clock, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    type: string;
    experience: string;
    posted: string;
    tags: string[];
    source: string;
    sourceIcon: string;
    companyLogo: string;
    isLiked?: boolean;
    isSaved?: boolean;
  };
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-all duration-200 hover:shadow-lg">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3">
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-700 flex-shrink-0">
              <ImageWithFallback
                src={job.companyLogo}
                alt={`${job.company} logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-lg leading-tight mb-1">
                {job.title}
              </h3>
              <p className="text-slate-300 font-medium mb-1">{job.company}</p>
              <div className="flex items-center text-sm text-slate-400 space-x-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{job.posted}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className={`text-slate-400 hover:text-white ${job.isLiked ? 'text-red-400' : ''}`}
            >
              <Heart className={`w-4 h-4 ${job.isLiked ? 'fill-current' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={`text-slate-400 hover:text-white ${job.isSaved ? 'text-blue-400' : ''}`}
            >
              <Bookmark className={`w-4 h-4 ${job.isSaved ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Job Details */}
        <div className="flex items-center space-x-4 mb-4 text-sm">
          <div className="flex items-center space-x-1 text-green-400">
            <DollarSign className="w-3 h-3" />
            <span className="font-medium">{job.salary}</span>
          </div>
          <Badge variant="outline" className="border-slate-600 text-slate-300">
            {job.type}
          </Badge>
          <Badge variant="outline" className="border-slate-600 text-slate-300">
            {job.experience}
          </Badge>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-blue-600/20 text-blue-300 border-blue-600/30 text-xs"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <span>via</span>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 rounded bg-slate-600 flex items-center justify-center">
                <span className="text-xs">{job.sourceIcon}</span>
              </div>
              <span className="font-medium">{job.source}</span>
            </div>
          </div>
          
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
            <ExternalLink className="w-3 h-3 mr-1" />
            View Job
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}