import "./Epstein.css"
import epsteinImage from "../../assets/4546.avif"

const Epstein = () => {

    const tittle: string = '‘Really a lot of amazing beauty’: emails show how model scout connected Epstein with young women'
    const imageSrc: string = epsteinImage
    const description: string = 'In This busyness I feel like fisherman some time I cache quick, some time no fish,” Daniel Siad, a model scout, wrote to Jeffrey Epstein in July 2014, explaining the frustrations of his work scouring the world for future models.'

    return (
        <section className="section shadow-lg flow-root block">
            <h1 className="tittle">{tittle}</h1>
            <img className="image" src={imageSrc} alt="Epstein" />
            <p className="description">{description}</p>
        </section>
    )

}

export default Epstein