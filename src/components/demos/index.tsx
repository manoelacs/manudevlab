import { BeachesDemo, CoreDemo, CountdownDemo, HomesDemo } from "./ProductDemos";
import { ChatDemo } from "./ChatDemo";
import { ComponentsDemo, DashboardDemo, MenuDemo, MobileDemo, WebsiteDemo } from "./ServiceDemos";

export type DemoKey =
  | "chat"
  | "host"
  | "website"
  | "dashboard"
  | "mobile"
  | "components"
  | "menu"
  | "homes"
  | "beaches"
  | "countdown"
  | "core";

const demos: Record<DemoKey, React.ReactNode> = {
  chat: <ChatDemo scenario="cafe" />,
  host: <ChatDemo scenario="host" />,
  website: <WebsiteDemo />,
  dashboard: <DashboardDemo />,
  mobile: <MobileDemo />,
  components: <ComponentsDemo />,
  menu: <MenuDemo />,
  homes: <HomesDemo />,
  beaches: <BeachesDemo />,
  countdown: <CountdownDemo />,
  core: <CoreDemo />,
};

/** Every example uses invented sample content and is labelled as a demo, so it can't be mistaken for client work. */
export function Demo({ name }: { name: DemoKey }) {
  return (
    <figure className="demo">
      <figcaption>Demo with sample content</figcaption>
      {demos[name]}
    </figure>
  );
}
