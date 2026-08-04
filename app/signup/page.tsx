import Header from "@/app/components/Header";
import AuthForm from "@/app/components/AuthForm";
import Footer from "@/app/components/Footer";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center bg-surface-soft px-[16px] py-[48px]">
        <AuthForm mode="signup" />
      </main>
      <Footer />
    </div>
  );
}
