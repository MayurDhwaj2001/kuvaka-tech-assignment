import LoginForm from "@/components/auth/LoginForm";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Welcome to Gemini Clone</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
          Sign in to continue
        </p>
      </div>
      <LoginForm />
    </main>
  );
}
