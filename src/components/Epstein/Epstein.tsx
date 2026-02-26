import "./Epstein.css"
import epsteinImage from "../../assets/4546.avif"

interface NewsProps {
    
    tittle: string; 
    imageSrc: string;
    description: string;
    isActive?: boolean;
}

    const News = (props: NewsProps) => {    
    return (
        <section className="section shadow-lg flow-root block">
            <h1 className="title">{props.tittle}</h1>
            <img className="image" src={props.imageSrc} alt="Epstein" />
            <p className="description">{props.description}</p>
            <button className="button">Read more</button>
            {props.isActive ? <p className="active">Active</p> : <p className="inactive">Inactive</p>}
            
        </section>
    )

}           


export default News