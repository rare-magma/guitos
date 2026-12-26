import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Router } from "wouter";
import "./App.css";
import "./colors.css";
import { BudgetProvider } from "@guitos/context/BudgetContext";
import { ConfigProvider } from "@guitos/context/ConfigContext";
import { ErrorProvider } from "@guitos/context/ErrorContext";
import { LoadingProvider } from "@guitos/context/LoadingContext";
import { NotificationProvider } from "@guitos/context/NotificationContext";
import { PwaInstallProvider } from "@guitos/context/PwaInstallContext";
import { BudgetPage } from "@guitos/sections/Budget/BudgetPage";

export function App() {
  return (
    <ErrorProvider>
      <LoadingProvider>
        <NotificationProvider>
          <ConfigProvider>
            <BudgetProvider>
              <PwaInstallProvider>
                {window.location.hostname === "guitos.app" && (
                  <aside className="domain-notice" aria-label="Domain move">
                    <strong>
                      guitos is moving to{" "}
                      <a href="https://guitos.onun.tech">guitos.onun.tech</a>.
                    </strong>{" "}
                    guitos.app domain will be removed in March 2027. The domains
                    store data separately: export your budgets as JSON on
                    guitos.app, then import them on the new site and check them.
                    Keep your backup. Set your preferences again and reinstall
                    the app if needed.
                  </aside>
                )}
                <Router>
                  <Route path="/" component={BudgetPage} />
                  <Route path="/:name" component={BudgetPage} />
                </Router>
              </PwaInstallProvider>
            </BudgetProvider>
          </ConfigProvider>
        </NotificationProvider>
      </LoadingProvider>
    </ErrorProvider>
  );
}
