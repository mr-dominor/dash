import SignupForm from "@/components/auth/SignupForm";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md">
        <SignupForm />
      </div>
    </div>
  );
}