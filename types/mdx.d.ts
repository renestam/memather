import { Problem } from ".";

declare module "*.mdx" {
  import { ComponentType } from "react";

  const Component: ComponentType<unknown>;
  export default Component;

  export const meta: {
    title: string;
    description: string;
    exercises: Problem[];
  };
}
