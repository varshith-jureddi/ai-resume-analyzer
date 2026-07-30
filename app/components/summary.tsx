import ScoreBadge from "./score-badge";
import ScoreHalf from "./score-half";

const Category=({title,score}:{title:string,score:number})=>{

    const textColor= score>70? 'text-green-600'
                    :score>50? 'text-yellow-600':'text-red-600';

    return(
        <div className="resume-summary">
            <div className="category">
                <div className="flex gap-2">
                    <p className="text-1xl font-medium">
                        {title}
                    </p>
                    <ScoreBadge score={score}/>
                </div>
                <div className="text-1xl">
                    <span className={`${textColor} text-2xl font-medium`} >
                    {score}
                    </span>/100
                </div>
            </div>
        </div>
    )
}

export default function Summary(){
    return(
        <div className="bg-white rounded-2xl shadow-md w-full">
            <div className="flex flex-row items-center gap-8">
                <ScoreHalf score={75}/>
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold">
                        Your Resume Score
                    </h2>
                    <p className="text-sm text-grey-500">
                        Score is based on the folloeing
                    </p>
                </div>
            </div>
            <Category title="Tone and Style" score={70}/>
            <Category title="Content" score={50}/>
            <Category title="Structure" score={65}/>
            <Category title="Skills" score={90}/>
        </div>
    )
}