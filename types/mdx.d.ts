declare module "*.mdx" {
  import { ComponentType } from "react";

  const Component: ComponentType<unknown>;
  export default Component;

  export const meta: {
    link: Url;
    route: number;
    id: string;
    title: string;
    order?: number;
    type?: "lesson" | "exercise";
    next?: string;
  };
}
