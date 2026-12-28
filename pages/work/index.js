import WorkSlider from "../../components/WorkSlider";
import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

const Work = () => {
  return (
    <div className="overflow-auto md:overflow-hidden min-h-screen bg-primary/30 py-36 md:pt-28 md:pb-24 xl:pb-12 flex items-center">
      <Circles />

      <div className="container mx-auto">
        <div className="flex flex-col">
          {/* text */}
          <div className="text-center flex flex-col mb-4">
            <motion.h2
              variants={fadeIn("up", 0.1)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="text-center h2 mb-4"
            >
              Meus
              <span className="text-accent">&nbsp;projetos</span>
            </motion.h2>

            <motion.p
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-4 max-w-[400px] mx-auto"
            >
              Alguns dos projetos que participei e desenvolvi para ajudar
              diferentes pessoas.
            </motion.p>
          </div>

          {/* slider */}
          <motion.div
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:max-w-[1080px] mx-auto"
          >
            <WorkSlider />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
