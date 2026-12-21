import LenisProvider from "@/components/providers/LenisProvider";
import Nav from "@/components/ui/Nav";

import "@/styles/posts.css";

export default function PostsLayout({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <Nav />
      {children}
    </LenisProvider>
  );
}
