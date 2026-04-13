import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Landing from "@/pages/Landing";
import Assessment from "@/pages/Assessment";
import Results, { IdentitySubroute, TensionsSubroute, SoulSubroute, FormationSubroute, RhythmSubroute } from "@/pages/Results";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60 * 1000 },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/assessment" component={Assessment} />
      <Route path="/results/:token" component={Results} />
      <Route path="/results/:token/identity" component={IdentitySubroute} />
      <Route path="/results/:token/tensions" component={TensionsSubroute} />
      <Route path="/results/:token/soul" component={SoulSubroute} />
      <Route path="/results/:token/formation" component={FormationSubroute} />
      <Route path="/results/:token/rhythm" component={RhythmSubroute} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "") }>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}
