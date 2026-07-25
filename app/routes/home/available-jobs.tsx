import ResultsHeader from "./results-header";

export default function AvailableJobs({ jobs }: any) {
  return (
    <>
      <ResultsHeader />
      {jobs.map((job: any) => (
        <p key={job.id}>{job.title}</p>
      ))}
    </>
  );
}
