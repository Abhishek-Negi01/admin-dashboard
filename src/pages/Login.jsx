import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/common/Input";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, isAuthenticating, authError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname ?? "/products";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate(redirectTo, { replace: true });
    } catch {
      // authError is already set inside AuthContext; nothing else to do here.
    }
  };

  const fillDemo = (demoUsername, demoPassword) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
  };

  return (
    <Card>
      <h1 className="text-xl font-semibold text-ink dark:text-dark-ink">
        Sign in
      </h1>
      <p className="mt-1 text-sm text-ink-soft dark:text-dark-ink-soft">
        Enter your credentials to access the dashboard.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <Input
          label="Username"
          name="username"
          autoComplete="username"
          placeholder="John123"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="%^%^%^&^xvsvh"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {authError && (
          <p role="alert" className="text-sm text-danger">
            {authError}
          </p>
        )}

        <Button type="submit" isLoading={isAuthenticating} className="w-full">
          Sign in
        </Button>
      </form>

      <div className="mt-6 rounded-lg bg-surface-inset p-3.5 text-xs text-ink-soft">
        <p className="font-medium text-ink mb-1.5">Demo accounts (DummyJSON)</p>
        <button
          type="button"
          onClick={() => fillDemo("emilys", "emilyspass")}
          className="block hover:text-primary"
        >
          Admin — emilys / emilyspass
        </button>
        <button
          type="button"
          onClick={() => fillDemo("michaelw", "michaelwpass")}
          className="block hover:text-primary"
        >
          User — michaelw / michaelwpass
        </button>
      </div>
    </Card>
  );
}
