import { Skills as SkillList, StackLayers } from "../../constants";

const Skills = () => (
  <section id="skills" className="scroll-mt-[calc(46svh-4rem)] pb-16 pt-12 lg:relative lg:z-20 lg:w-[38%] lg:scroll-mt-0 lg:pb-[10vh] lg:pt-[20vh]">
    <h2 className="text-title">Every layer, from screen to silicon</h2>
    {StackLayers.map((layer) => (
      <div key={layer.id} id={`layer-${layer.id}`} data-layer className="flex flex-col justify-center py-12 lg:min-h-svh">
        <h3 className="text-title lg:text-[clamp(2.75rem,4.6vw,5rem)] lg:leading-none">{layer.name}</h3>
        <p className="mt-4 max-w-[26rem] text-lead">{layer.line}</p>
        <ul className="mt-7 grid max-w-[28rem] grid-cols-2 gap-x-8 text-soft">
          {SkillList.filter((skill) => layer.categories.includes(skill.category)).map((skill) => (
            <li key={skill.text} className="border-t border-line py-2">{skill.text}</li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Skills;
