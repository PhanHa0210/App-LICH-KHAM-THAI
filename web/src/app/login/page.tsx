import ClinicBrand from "@/components/ClinicBrand";
import { readPhone } from "@/lib/session";
import { redirect } from "next/navigation";
import LoginClient from "./LoginClient";

export default function LoginPage() {
  if (readPhone()) redirect("/app");

  return (
    <div id="lckt" className="lk-page-setup">
      <div className="lk-wrap">
        <ClinicBrand />
        <div className="lk-head">
          <h2>Lịch Khám Thai</h2>
        </div>
        <div className="lk-card">
          <div className="lk-flow-note">Nhập số điện thoại để vào lịch</div>
          <LoginClient />
        </div>
      </div>
    </div>
  );
}
