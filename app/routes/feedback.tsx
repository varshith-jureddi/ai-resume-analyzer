import { Link } from "react-router"
import ATS from "~/components/ats"
import Details from "~/components/details"
import Summary from "~/components/summary"

export const meta=()=>([
    {title:" Feedback"},
    {name:'feedback',content:'feedback'}
])
interface Suggestion {
  type: "good" | "improve";
  tip: string;
}
export default function Feedback(){
    const suggest: Suggestion ={
        type:"good",
        tip:"work more"
    }

    
    
    return (
        <main className="pt-0!">
            <nav className="resume-nav">
                <Link to='/' className="back-button">
                <img src="/icons/back.svg" alt="logo" className="w-2.5 h-2.5" />
                <span className="text-grey-500 text-sm font-medium">Back To Home Page</span>
                </Link>
            </nav>
                <div className="flex flex-row w-full max-lg:flex-col-reverse">
                    <section className="feedback-section bg-url[('/images/bg-main.svg')] h-screen bg-cover sticky top-0 items-center justify-center">
                            <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-wxl:h-fit w-fit">
                                <a href="">
                                    <img src="/images/resume_01.png" alt="" className="w-full h-full object-contain round-2xl" title="Resume"/>
                                </a>
                            </div> 
                    </section>
                    <section className="feedback-section">
                        <h2 className="text-4xl text-black! font-bold ">Resume Review</h2>
                        {/* {feedback ? ():()} */}
                        <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                            {/* ATS Review */}
                            <Summary/>
                            <ATS score={75} suggestions={[]}/>
                            <Details/>
                        </div>
                    </section>
                </div>
        </main>
    )
}