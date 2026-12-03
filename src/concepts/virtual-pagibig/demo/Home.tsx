import { Button } from "../components/Button.tsx";
import { TaskList, TaskRow } from "../components/TaskList.tsx";
import { DemoSplit } from "./DemoSplit.tsx";
import { demoPaths } from "./paths.ts";
import { homeTasks } from "./services.ts";

/** The demo's home: the real site's six services, then create account and log in. */
export function DemoHome() {
  return (
    <DemoSplit>
      <p className="text-label text-ink-muted">Lingkod Pag-IBIG, 24/7</p>
      <h1 className="mt-2 text-title">
        Pay, apply and check your <span className="whitespace-nowrap">Pag-IBIG</span> records online
      </h1>
      <p className="mt-3 text-ink-muted">No queue, no branch visit.</p>
      <div className="mt-8">
        <TaskList label="Services">
          {homeTasks.map((task) => (
            <TaskRow key={task.href} href={task.href} icon={task.icon} title={task.title} />
          ))}
        </TaskList>
      </div>
      <div className="mt-6 grid gap-2 min-[22.5rem]:grid-cols-2">
        <Button href={demoPaths.createAccount} fullWidth>
          Create account
        </Button>
        <Button href={demoPaths.logIn} variant="secondary" fullWidth>
          Log in
        </Button>
      </div>
    </DemoSplit>
  );
}
