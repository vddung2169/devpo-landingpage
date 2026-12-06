import { redirect } from "next/navigation";
import { NOI_BO_HOME_PATH } from "@/lib/noi-bo-auth";

// /noi-bo không có nội dung riêng -> đưa thẳng vào trang nội bộ mặc định.
// (Middleware đã chặn người chưa nhập PIN trước khi tới đây.)
export default function NoiBoIndex() {
  redirect(NOI_BO_HOME_PATH);
}
