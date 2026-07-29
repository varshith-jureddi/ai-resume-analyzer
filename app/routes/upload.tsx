import { useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "~/components/navbar";
import Uploader from "~/components/uploader";

export default function Upload(){
    const navigate = useNavigate();
    const [isProcessing,setIsProcesing]=useState(false);
    const [statustext,setstatus]=useState("");
    const [file,setFile] =useState<File|null>(null);

    const handleFile=(file: File | null) => {
        setFile(file);
    }

    async function handleAnalyze({company, job, description, file}:{company:string, job:string, description:string, file: File}) {
        setIsProcesing(true);
        setstatus('...Analyzing');
        // const uploadedfile = await fs.upload([file]);

    }



    const handleSubmit=(e:FormDataEvent)=>{
        e.preventDefault();
        const form= e.currentTarget.closest('form');
        if(!form) return;
        const formData= new FormData(form);
        const company=formData.get('company-name') as string;
        const job=formData.get('job') as string;
        const description=formData.get('description') as string;

        console.log({company,job,description,file});
        // if(!file) return;

        handleAnalyze({company, job, description, file});
        // navigate(`/resume/${uuid}`);
        navigate(`/resume/feedback`);
    }

    return(
       <main className="bg-[url('/images/bg-main.svg')] bg-cover">
        <Navbar/>
        <section className="main-section">
            <div className="page-heading">
                <h1>AI Insights on your resume</h1>
                {isProcessing?(
                    <div className="">
                        <h2>{statustext}</h2>
                        <img src="images/resume-scan.gif" className="w-full" />
                    </div>
                ):(
                    <h2>Upload Your Resume</h2>
                )}
                {!isProcessing&&(
                    <form id="upload-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="form-div">
                            <label htmlFor="company-name" className="p-1 font-medium">Company</label>
                            <input type="text" name="company-name" placeholder="company-name" id="company-name" />
                        </div>
                        <div className="form-div">
                            <label htmlFor="job" className="p-1 font-medium">Job Title</label>
                            <input type="text" name="job" placeholder="job" id="job" />
                        </div>
                        <div className="form-div">
                            <label htmlFor="description" className="p-1 font-medium">Job Description</label>
                            <textarea rows={5} name="description" id="description" placeholder="description"></textarea>
                        </div>
                        <div className="form-div">
                            <label htmlFor="uploader" className="p-1 font-medium">Upload</label>
                            <Uploader onFileSelect={handleFile}/>
                        </div>
                        <button className="primary-button" type="submit">
                            Analyze
                        </button>
                    </form>
                )}
            </div>
        </section>

       </main>
    )
}