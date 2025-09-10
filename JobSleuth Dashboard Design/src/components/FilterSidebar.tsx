import { Filter, ChevronDown, X } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";

export function FilterSidebar() {
  const activeFilters = ["Remote", "React", "$100k+"];

  return (
    <div className="w-80 bg-slate-800 border-r border-slate-700 p-6 h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <h3 className="text-white font-medium">Filters</h3>
        </div>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          Clear All
        </Button>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm text-slate-400 mb-2">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            {activeFilters.map((filter) => (
              <Badge key={filter} variant="secondary" className="bg-blue-600/20 text-blue-300 border-blue-600/30">
                {filter}
                <X className="w-3 h-3 ml-1 cursor-pointer" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Job Type */}
      <Collapsible defaultOpen className="mb-6">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-left hover:bg-slate-700 rounded">
          <span className="text-white font-medium">Job Type</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-3">
          {["Full-time", "Part-time", "Contract", "Freelance"].map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox id={type} />
              <label htmlFor={type} className="text-slate-300 text-sm cursor-pointer">
                {type}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Experience Level */}
      <Collapsible defaultOpen className="mb-6">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-left hover:bg-slate-700 rounded">
          <span className="text-white font-medium">Experience Level</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-3">
          {["Entry Level", "Mid Level", "Senior Level", "Lead/Principal"].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox id={level} />
              <label htmlFor={level} className="text-slate-300 text-sm cursor-pointer">
                {level}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Salary Range */}
      <Collapsible defaultOpen className="mb-6">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-left hover:bg-slate-700 rounded">
          <span className="text-white font-medium">Salary Range</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-3">
          <div className="space-y-4">
            <div className="px-2">
              <Slider
                defaultValue={[50]}
                max={200}
                step={10}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-sm text-slate-400">
              <span>$50k</span>
              <span>$200k+</span>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Remote Work */}
      <Collapsible defaultOpen className="mb-6">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-left hover:bg-slate-700 rounded">
          <span className="text-white font-medium">Work Location</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-3">
          {["Remote", "Hybrid", "On-site"].map((location) => (
            <div key={location} className="flex items-center space-x-2">
              <Checkbox id={location} />
              <label htmlFor={location} className="text-slate-300 text-sm cursor-pointer">
                {location}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Technology Stack */}
      <Collapsible defaultOpen className="mb-6">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-left hover:bg-slate-700 rounded">
          <span className="text-white font-medium">Tech Stack</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-3">
          {["React", "Python", "Node.js", "TypeScript", "AWS", "Docker"].map((tech) => (
            <div key={tech} className="flex items-center space-x-2">
              <Checkbox id={tech} />
              <label htmlFor={tech} className="text-slate-300 text-sm cursor-pointer">
                {tech}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}