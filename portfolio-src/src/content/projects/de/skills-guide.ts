import img0 from "../../../assets/thumbnails/skills-guide.png";

import type { ProjectContent } from "../../types";

export default {
  title: "Skills Guide",
  theme: "light",
  tags: ["claude-code", "skills", "agent"],
  videoBorder: false,
  live: "https://wangcansunking.github.io/skills-guide/",
  description:
    "Matt Pocock (39) + Poteto 土豆姐 pstack (60) 共 99 个 Agent Skills 交互式图鉴 — 支持按作者与触发方式筛选、全文搜索与命令一键复制.",
  components: [
    { type: "media", props: { type: "image", src: img0, alt: "Agent Skills Guide", caption: "99 个 Agent Skills 完整图鉴" } },
  ],
} as const satisfies ProjectContent;
