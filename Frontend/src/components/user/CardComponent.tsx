import { Star } from "lucide-react";

export interface ProjectCardProps {
  project: any;
  variant?: "landing" | "grid" | "list";
  onClick: (project: any) => void;
}

export function CardComponent({ project, variant = "grid", onClick }: ProjectCardProps) {
  if (variant === "landing") {
    return (
      <div
        onClick={() => onClick(project)}
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 transition-all hover:-translate-y-1 cursor-pointer group"
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              target.parentElement!.style.background = `linear-gradient(135deg, var(--tw-gradient-stops))`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${project.color || 'from-blue-600 to-indigo-600'}`}>
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-gray-900 font-semibold mb-2 group-hover:text-[#2563EB] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {project.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{project.subtitle}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags?.map((tag: string) => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <div className="text-xs text-gray-400">{project.campus}</div>
              <div className="text-xs font-medium text-gray-600 mt-0.5">{project.prodi}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div
        onClick={() => onClick(project)}
        className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4 hover:shadow-md hover:border-[#2563EB]/20 transition-all cursor-pointer group"
      >
        <img src={project.image} alt={project.title} className="w-20 h-20 rounded-lg object-cover shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 mr-2">{project.category}</span>
              <h3 className="text-gray-900 font-semibold text-sm mt-1 group-hover:text-[#2563EB] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {project.title}
              </h3>
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-1 line-clamp-1">{project.subtitle}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-gray-400">{project.campus}</span>
          </div>
        </div>
      </div>
    );
  }

  // default grid variant
  return (
    <div
      onClick={() => onClick(project)}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:shadow-blue-900/5 hover:-translate-y-1 transition-all cursor-pointer group"
    >
      <div className="relative h-44 overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="p-4">
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{project.category}</span>
        <h3 className="text-gray-900 font-semibold mt-2 mb-1 text-sm group-hover:text-[#2563EB] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {project.title}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{project.subtitle}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {project.tags?.map((tag: string) => (
            <span key={tag} className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 text-xs">{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-400 truncate w-full">{project.prodi || project.campus}</div>
        </div>
      </div>
    </div>
  );
}
