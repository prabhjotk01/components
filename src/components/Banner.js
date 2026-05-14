import Button from "./Button";

function Banner(props) {
    return (
        <section className="banner">
            <h2>{props.title}</h2>
            <p>{props.text}</p>
            <div className="flex">
                <Button text={props.primaryText} type="btn-primary" />
                <Button text={props.secondaryText} type="btn-secondary" />
            </div>
        </section>
    );
}

export default Banner;