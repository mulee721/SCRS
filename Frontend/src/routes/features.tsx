import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/features")({
  component: FeaturesRedirect,
});

/** Redirect /features → /#features */
function FeaturesRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/" }).then(() => {
      setTimeout(() => {
        document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    });
  }, [navigate]);
  return null;
}
