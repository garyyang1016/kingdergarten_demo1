import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("robots.txt", "routes/robots[.]txt.ts"),
] satisfies RouteConfig;
