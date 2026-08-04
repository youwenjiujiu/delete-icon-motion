---
name: delete-motion
description: 把页面上静态的 Delete 按钮升级为"扫把扫字进垃圾桶"的语义动效(纯 CSS/SVG,零依赖,支持 React/Vue/原生/任意框架)。当用户说"给 delete 按钮加动效"、"用 delete motion"、"让删除按钮动起来"、"apply delete motion" 时使用。
---

# Delete Motion — 语义删除按钮动效

把一个静态 Delete 按钮替换为完整的删除叙事动画:垃圾桶开盖(水平悬停)→ 扫把入场、后摆蓄力 → 钟摆式挥扫,"Delete" 文字被扫到哪消到哪 → 碎片沿弧线落进桶口 → 扫把回程揭示 "Done" → 合盖微颤 → 无缝复位。时长 4.18s,纯 CSS keyframes 驱动,Shadow DOM 隔离,无任何运行时依赖(不加载字体/图片/Lottie/第三方脚本),SSR 安全,自动respect `prefers-reduced-motion`。

## 资产(已打磨定稿,禁止改动动画内部)

- `assets/web-component/icon-motion.js` — 核心 `<icon-motion>` 自定义元素(ES module,自包含)
- `assets/react/IconMotion.js` + `.d.ts` — React 包装(forwardRef,依赖同目录相对路径 `../web-component/icon-motion.js`)
- `assets/vue/IconMotion.js` + `.d.ts` — Vue 3 包装(同上)

## 执行步骤

1. **定位目标按钮**:在用户项目里找到静态 Delete 按钮(grep "Delete"/"删除"、`onClick={handleDelete}` 等),确认框架(React/Vue/Svelte/原生…)与按钮尺寸、品牌色。
2. **拷贝资产进项目**:把 `assets/web-component/`(以及对应框架的包装层)复制到项目源码目录,如 `src/components/icon-motion/`。保持 react/vue 包装对 `../web-component/icon-motion.js` 的相对路径,或按项目习惯调整 import。非 React/Vue 框架(Svelte/Angular/原生)直接用 web component。
3. **替换按钮视觉、保留按钮语义**:真实的 `<button>` 元素、点击处理器、focus 行为、`aria-label` 必须保留;`<icon-motion>` 只作为按钮内部的视觉层挂载(`aria-hidden="true"`)。原静态文字/图标移除或隐藏,由动效内的 "Delete/Done" 文字承担。
4. **接线交互(产品内默认模式:点击播放一次)**:
   - `autoplay="false" loop="false" presentation="inline"`
   - 点击按钮 → `motionRef.restart()`(inline 模式从第一个可见语义拍开始,无需等镜头intro)→ 在 `motion-complete` 事件里执行真正的删除逻辑
   - "Done" 在时间轴 72%–93% 期间展示;动画按无缝循环设计,单次播放结束会自然回到静止的 "Delete" 态(适合按钮/所在行随后被移除或复用的场景)。若需要停在 "Done",在 `motion-complete` 里调用 `setProgress(0.8); pause()`
   - 若删除失败,调用 `seek(0)` 复位
   - 仅营销页/演示场景才用 `autoplay loop`
5. **尺寸与配色**:组件填满宿主插槽,内容比例为 300:92(约 3.26:1),给宿主设定宽高,如 `width: 202px; height: 62px; overflow: visible;`。品牌色通过属性传入,不改 CSS:`accent`(主色,默认 #CC0033)、`label`(默认 "Delete",可用 "删除")、`result-label`(默认 "Done",可用 "已删除")。文字宽度按 24px/300vb 单位设计,label 建议 ≤8 个拉丁字符或 4 个汉字。
6. **验证**:跑起项目(或用 playwright 截帧)确认:静止态盖子合严、点击后完整播放、结束显示 result-label、真实删除逻辑被触发、Tab focus 可见。

## API 速查

属性:`accent` `light` `background` `bar` `foreground` `muted` `shadow` `label` `result-label` `duration` `autoplay` `loop` `paused` `presentation`(布尔属性设 false 要显式写 `="false"`)
方法:`play()` `pause()` `restart()` `seek(ms)` `setProgress(0..1)`
事件:`motion-ready` `motion-play` `motion-pause` `motion-seek` `motion-loop` `motion-complete`

### React 示例

```jsx
import { useRef } from "react";
import { IconMotion } from "@/components/icon-motion/react/IconMotion.js";

export function DeleteButton({ onDelete }) {
  const motion = useRef(null);
  return (
    <button
      type="button"
      aria-label="Delete"
      onClick={() => { motion.current?.restart(); }}
      style={{ position: "relative", width: 202, height: 62 }}
    >
      <IconMotion
        ref={motion}
        accent="#CC0033"
        label="Delete"
        result-label="Done"
        autoplay={false}
        loop={false}
        presentation="inline"
        aria-hidden="true"
        onMotionComplete={onDelete}
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      />
    </button>
  );
}
```

### Vue 3 示例

```vue
<script setup>
import { ref } from "vue";
import { IconMotion } from "@/components/icon-motion/vue/IconMotion.js";
const motion = ref(null);
const emit = defineEmits(["delete"]);
</script>

<template>
  <button type="button" aria-label="Delete" class="delete-btn"
    @click="motion?.restart()">
    <IconMotion ref="motion" accent="#CC0033" label="Delete" result-label="Done"
      :autoplay="false" :loop="false" presentation="inline" aria-hidden="true"
      @motion-complete="emit('delete')" />
  </button>
</template>
```

### 原生 / 其他框架

```js
import "./icon-motion/web-component/icon-motion.js";
```
```html
<button type="button" aria-label="Delete" id="del" style="position:relative;width:202px;height:62px">
  <icon-motion id="delMotion" accent="#CC0033" label="Delete" result-label="Done"
    autoplay="false" loop="false" presentation="inline" aria-hidden="true"
    style="position:absolute;inset:0;overflow:visible"></icon-motion>
</button>
<script>
  del.addEventListener("click", () => delMotion.restart());
  delMotion.addEventListener("motion-complete", () => {/* 真正的删除 */});
</script>
```

## 禁改项与坑

- **不要改动 keyframes、SVG path、`transform-origin`**。所有 `transform-origin` 是按 `transform-box: fill-box`(包围盒相对)精确换算过的(扫把支点 `17px 58px`、盖子 `12.6px 10.2px`);盖子的闭合姿态含 +7° 修正旋转补偿素材自身的倾斜。改动任何一处都会让扫把/盖子绕错支点飞出去。
- 换文案/换色一律走属性(`label` / `accent` 等),不要进 Shadow DOM 改样式。
- `duration` 可整体缩放节奏(默认 4180ms);所有 beat 是百分比定义的,缩放安全。
- `prefers-reduced-motion: reduce` 时组件停在静止图标;除非产品有用户可控的动效开关,不要加 `reduced-motion="allow"`。
- 组件通过 ES module 注册,只 import 一次;在 SSR 里 import 安全(仅浏览器端注册元素)。
- 视频/邮件等不能跑 JS 的场合,用 `~/motion/semantic-motion-samples/delete/motion.mp4` 导出件,不要嵌组件。
