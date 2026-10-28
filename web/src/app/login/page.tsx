import ClinicBrand from "@/components/ClinicBrand";
import ScheduleSources from "@/components/ScheduleSources";
import { readPhone } from "@/lib/session";
import { redirect } from "next/navigation";
import LoginClient from "./LoginClient";

export default function LoginPage() {
  if (readPhone()) redirect("/app");

  return (
    <div id="lckt" className="lk-page-setup lk-page-login">
      <div className="lk-wrap">
        <ClinicBrand />
        <header className="lk-login-head">
          <h1>Lịch khám thai</h1>
          <p>Cùng mẹ theo dõi từng mốc khám thai</p>
        </header>
        <section className="lk-card lk-login-card" aria-labelledby="lk-login-title">
          <h2 id="lk-login-title">chào Mom bầu ❤️</h2>
          <p className="lk-login-intro">Nhập số điện thoại để mở lịch khám của mẹ.</p>
          <LoginClient />
        </section>
        <ScheduleSources />
      </div>
    </div>
  );
}
