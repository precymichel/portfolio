
import SkillCard from "./SkillCard";

function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-900 py-24 px-6"
    >
      <h2 className="text-5xl font-bold text-center text-white mb-16">
        My Skills
      </h2>

     <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <SkillCard skill="HTML" percentage={95} />
        <SkillCard skill="CSS" percentage={90} />
        <SkillCard skill="JavaScript" percentage={85} />
        <SkillCard skill="React" percentage={80} />
        <SkillCard skill="Python" percentage={85} />
        <SkillCard skill="SQL" percentage={80} />
       <SkillCard skill="Node.js" percentage={75} />
       <SkillCard skill="Express.js" percentage={70} />
       <SkillCard skill="PostgreSQL" percentage={75} />
       <SkillCard skill="MongoDB" percentage={75} />
      </div>
    </section>
  );
}

export default Skills;
