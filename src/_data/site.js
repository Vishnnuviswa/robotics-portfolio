const rawPrefix = process.env.PATH_PREFIX ?? "/robotics-portfolio/";
const clean = rawPrefix.replace(/^\/+|\/+$/g, "");
export default {
  title: "Vishnnu's robotics notes",
  author: "Vishnnu Viswanath",
  description: "A beginner's robotics notes: a talking desk robot called Rocky, and a daily build log for a tiny 3D-printed walking robot called Sesame.",
  origin: (process.env.SITE_ORIGIN ?? "https://USERNAME.github.io").replace(/\/+$/, ""),
  prefix: clean ? "/" + clean : "",
  defaultImage: "/img/og-default.jpg",
  language: "en",
};
