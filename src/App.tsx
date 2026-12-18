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
