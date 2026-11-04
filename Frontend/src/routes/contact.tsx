import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  component: ContactRedirect,
});

/** Redirect /contact → /#contact */
function ContactRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/" }).then(() => {
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    });
  }, [navigate]);
  return null;
}
