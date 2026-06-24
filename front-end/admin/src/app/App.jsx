import { RouterProvider } from "react-router";
import { router } from "./routes";

import { ViolationProvider } from "../context/ViolationContext";
import { SubjectProvider } from "../context/SubjectContext";
import { KelasProvider } from "../context/KelasContext";
import { StudentProvider } from "../context/StudentContext";
import { ViolationRecordProvider } from "../context/ViolationRecordContext";
import { AuthProvider } from "../context/authContext";

import { useEffect } from "react";

function App() {
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      if (
        typeof args[0] === "string" &&
        args[0].includes("Encountered two children with the same key")
      ) {
        return;
      }
      originalError.apply(console, args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return (
    <AuthProvider>
      <ViolationProvider>
        <SubjectProvider>
          <KelasProvider>
            <StudentProvider>
              <ViolationRecordProvider>
                <RouterProvider router={router} />
              </ViolationRecordProvider>
            </StudentProvider>
          </KelasProvider>
        </SubjectProvider>
      </ViolationProvider>
    </AuthProvider>
  );
}

export default App;
