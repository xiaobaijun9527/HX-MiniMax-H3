/**
 * HX 节点外观 — 复刻 HX 的节点配色
 * ======================================
 * 所有 HX_ 开头的节点：标题栏青蓝色 #16727c，主体紫色 #4F0074。
 * 与 HX_ToolBox 的 Fill-Nodes.appearance 保持一致。
 */

import { app } from "../../scripts/app.js";

app.registerExtension({
    name: "HX.Appearance",
    async nodeCreated(node) {
        if (node.comfyClass && node.comfyClass.startsWith("HX_")) {
            node.color = "#16727c";
            node.bgcolor = "#4F0074";
        }
    }
});
