import { motion } from "framer-motion";
import { personal } from "../../data/personal";

const DeveloperCard = () => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
      className="overflow-hidden rounded-2xl border border-slate-700 bg-[#0d1117] shadow-2xl"
    >
      {/* Window Header */}
      <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-900 px-4 py-3">
        <div className="h-3 w-3 rounded-full bg-red-500"></div>
        <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
        <div className="h-3 w-3 rounded-full bg-green-500"></div>

        <span className="ml-4 text-sm text-slate-400">
          developer.ts
        </span>
      </div>

      {/* Code */}
      <div className="p-6 font-mono text-sm leading-8">

        <p>
          <span className="text-purple-400">const</span>{" "}
          <span className="text-blue-400">developer</span>{" "}
          <span className="text-white">=</span>{" "}
          <span className="text-yellow-300">{"{"}</span>
        </p>

        <p className="ml-4">
          <span className="text-cyan-400">name</span>
          <span className="text-white">:</span>{" "}
          <span className="text-green-400">
            "{personal.name}"
          </span>
          ,
        </p>

        <p className="ml-4">
          <span className="text-cyan-400">role</span>
          <span className="text-white">:</span>{" "}
          <span className="text-green-400">
            "{personal.role}"
          </span>
          ,
        </p>

        <p className="ml-4">
          <span className="text-cyan-400">location</span>
          <span className="text-white">:</span>{" "}
          <span className="text-green-400">
            "{personal.location}"
          </span>
          ,
        </p>

        <p className="ml-4">
          <span className="text-cyan-400">skills</span>
          <span className="text-white">:</span>{" "}
          <span className="text-yellow-300">[</span>
        </p>

        <p className="ml-8 text-green-400">
          "Java",
        </p>

        <p className="ml-8 text-green-400">
          "React",
        </p>

        <p className="ml-8 text-green-400">
          "TypeScript",
        </p>

        <p className="ml-8 text-green-400">
          "REST APIs"
        </p>

        <p className="ml-4">
          <span className="text-yellow-300">]</span>,
        </p>

        <p className="ml-4">
          <span className="text-cyan-400">status</span>
          <span className="text-white">:</span>{" "}
          <span className="text-green-400">
            "Open to Work"
          </span>
        </p>

        <p>
          <span className="text-yellow-300">{"};"}</span>
        </p>

      </div>
    </motion.div>
  );
};

export default DeveloperCard;