"use client";

import { Toaster } from "sonner";

export default function GlobalToast() {
  return (
    <Toaster 
      position="top-center" // 提示框出现在顶部居中
      expand={true} // 允许多条消息堆叠
      richColors // 允许使用丰富颜色
      toastOptions={{
        // 自定义样式，让它匹配你的网站风格
        style: {
          background: "rgba(255, 255, 255, 0.85)", // 微微透明的白色背景
          backdropFilter: "blur(12px)", // 磨砂玻璃效果 (稍微加重一点)
          border: "1px solid rgba(225, 29, 72, 0.15)", // 你的品牌红边框，极淡
          color: "#18181b", // zinc-900
          fontSize: "14px",
          fontFamily: "var(--font-jetbrains-mono)", // 使用项目中的字体
          padding: "16px 24px",
          boxShadow: "0 10px 30px -10px rgba(225, 29, 72, 0.15)", // 红色系的阴影
          borderRadius: "16px", // 圆润的边角
        },
        className: "group toast-group", 
      }}
      // 针对不同类型的特殊配置
      theme="light"
    />
  );
}