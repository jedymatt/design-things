import { useParams } from "react-router";
import { TaskList, TaskRow } from "../components/TaskList.tsx";
import { BackToServices } from "./BackToServices.tsx";
import { DemoSplit } from "./DemoSplit.tsx";
import { NotInDemo } from "./NotInDemo.tsx";
import { demoPaths } from "./paths.ts";
import { services } from "./services.ts";

/** One service's options. Replaces the real site's tiles that swap in place. */
export function ServiceMenu() {
  const { service: slug } = useParams();
  const service = services.find((candidate) => candidate.slug === slug);
  if (!service) return <NotInDemo />;

  return (
    <DemoSplit>
      <BackToServices />
      <h1 className="mt-6 text-title">{service.title}</h1>
      <div className="mt-6">
        <TaskList label={service.title}>
          {service.options.map((option) => (
            <TaskRow
              key={option.title}
              href={demoPaths.notInDemo}
              title={option.title}
              description={option.description}
            />
          ))}
        </TaskList>
      </div>
    </DemoSplit>
  );
}
