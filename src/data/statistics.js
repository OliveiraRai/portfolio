import { projects } from "./projects";
import { technologies } from "./technologies";

tech_in_use = technologies.length
concluded_projects = projects.length

export const statistics = [
  { label: "Projetos concluídos", value: concluded_projects },
  { label: "Tecnologias em uso", value: tech_in_use }
];
