import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutRedirect,
});

/** Redirect /about → /#about */
function AboutRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/" }).then(() => {
      setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    });
  }, [navigate]);
  return null;
}
