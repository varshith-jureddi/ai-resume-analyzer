import Navbar from "~/components/navbar";
import type { Route } from "./+types/home";
import { resumes } from "../../constants";
import ResumeCard from "~/components/resume-cards";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Resume Analyzer" },
    { name: "description", content: "Get Feedback on your Resume!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar/>
        <section className="main-section">
          <div className="page-heading pb-4">
            <h1>AI Resume Analyzer</h1>
            <h2>Check your Resume performance with AI insights</h2>
          </div>
            {resumes.length>0 &&(
              <div className="resumes-section gap">
                {resumes.map(resume=>(
                  <ResumeCard key={resume.id} resume={resume}></ResumeCard>
                ))}
              </div>
            )
          }
        </section>
        
  </main>;
}
