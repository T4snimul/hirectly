import type { Route } from "./+types/home";
import { useAuth } from "~/contexts/auth-context";
import CompanyDashboard from "./company/company-dashboard";
import UserDashboard from "./user/user-dashboard";
import Hero from "./home/hero";
import Search from "./home/search";
import AvailableJobs from "./home/available-jobs";
import api from "~/api/axios";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hirectly" },
    { name: "description", content: "Welcome to Hirectly!" },
  ];
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const jobs = await api.get(`/jobs`);
  return jobs;
}

export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { user } = useAuth();
  const { data } = loaderData;

  return (
    <>
      {user?.role === "COMPANY" ? (
        <CompanyDashboard />
      ) : user?.role === "USER" ? (
        <UserDashboard />
      ) : (
        <>
          <Hero />
          <Search />
          <AvailableJobs jobs={data.data} />
        </>
      )}
    </>
  );
}
