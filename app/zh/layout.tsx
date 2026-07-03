export default function ChineseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div lang="zh-CN" className="contents">
      {children}
    </div>
  );
}
