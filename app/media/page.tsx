import type { Metadata } from "next";
import PublicMediaPage from "../PublicMediaPage";

const title = "公共媒体 / Public Work | 陈昶文";
const description = "陈昶文的媒体文章、播客与公共对谈。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/media/" },
  openGraph: { type: "website", title, description, url: "/media/", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function MediaPage() {
  return <PublicMediaPage />;
}
