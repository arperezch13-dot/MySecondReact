import "./Epstein.css"
import epsteinImage from "../../assets/4546.avif"

interface NewsProps {
    
    tittle: string; 
    imageSrc: string;
    description: string;
}

    const News = (props: NewsProps) => {    
    return (
        <section className="section shadow-lg flow-root block">
            <h1 className="title">{props.tittle}</h1>
            <img className="image" src={props.imageSrc} alt="Epstein" />
            <p className="description">{props.description}</p>
        </section>
    )

}           


export default News