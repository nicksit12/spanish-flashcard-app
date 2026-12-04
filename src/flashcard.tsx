import { useState } from 'react'

type FlashcardProps = {
    question: String
    answer: String
    reveal: boolean
}

function Flashcard( {question, answer, reveal}: FlashcardProps){
    const [revealed, setRevealed] = useState(reveal)

    return (
        <article>
            <h2> {question} </h2>
        
        {revealed ? <p> {answer} </p> : <button onClick={() => setRevealed(true)}> 
            Reveal
        </button> }
        </article>
    )
}

export default Flashcard
